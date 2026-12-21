(()=>{var ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,hh=1,Hd=2;var Ua=1,wr=2,Ar=3,ci=0,nn=1,yn=2,As=0,Rr=1,Rs=2,uh=3,dh=4,Gd=5;var Cs=100,Vd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,Kd=202,Jd=203,fh=204,ph=205,$d=206,jd=207,Qd=208,ef=209,tf=210,nf=211,sf=212,rf=213,af=214,Zo=0,Ko=1,Jo=2,sr=3,$o=4,jo=5,Qo=6,el=7,Ml=0,of=1,lf=2,hi=0,mh=1,gh=2,_h=3,Ps=4,xh=5,yh=6,vh=7,Kc="attached",cf="detached",Mh=300,Oi=301,es=302,Oa=303,Fa=304,Qn=1e3,Ln=1001,rr=1002,Ct=1003,Cr=1004;var Ba=1005;var Yt=1006,Sl=1007;var ui=1008;var vn=1009,Sh=1010,bh=1011,Pr=1012,bl=1013,Xn=1014,pn=1015,qn=1016,Tl=1017,El=1018,Is=1020,Th=35902,Eh=35899,wh=1021,Ah=1022,Un=1023,ei=1026,di=1027,wl=1028,Al=1029,ts=1030,Rl=1031;var Cl=1033,za=33776,ka=33777,Ha=33778,Ga=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Ol=37496,Fl=37488,Bl=37489,Va=37490,zl=37491,kl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Kl=37817,Jl=37818,$l=37819,jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,Wa=36285,rc=36286;var fs=2300,ps=2301,qo=2302,Jc=2303,$c=2400,jc=2401,Qc=2402,hf=2500;var Rh=0,Xa=1,Ir=2,uf=3200;var qa=0,df=1,Fi="",zt="srgb",fn="srgb-linear",oa="linear",Tt="srgb";var Yo=7680;var ff=519,pf=512,mf=513,gf=514,Ch=515,_f=516,xf=517,Ph=518,Ih=519,Lh=35044;var Dh="300 es",Dn=2e3,ar=2001;function Fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yf(){let s=or("canvas");return s.style.display="block",s}var Vu={},lr=null;function la(...s){let e="THREE."+s.shift();lr?lr("log",e,...s):console.log(e,...s)}function vf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xe(...s){s=vf(s);let e="THREE."+s.shift();if(lr)lr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ke(...s){s=vf(s);let e="THREE."+s.shift();if(lr)lr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nn(...s){let e=s.join(" ");e in Vu||(Vu[e]=!0,Xe(...s))}function Mf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sf={[Zo]:Zo,[Jo]:Qo,[$o]:$o,[sr]:jo,[Ko]:Ko,[Qo]:Jo,[el]:el,[jo]:sr},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,nr=Math.PI/180,ms=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Nh(s,e){return(s%e+e)%e}function kp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hp(s,e,t){return s!==e?(t-s)/(e-s):0}function sa(s,e,t){return(1-t)*s+t*e}function Gp(s,e,t,n){return sa(s,e,1-Math.exp(-t*n))}function Vp(s,e=1){return e-Math.abs(Nh(s,e*2)-e)}function Wp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Yp(s,e){return s+Math.random()*(e-s)}function Zp(s){return s*(.5-Math.random())}function Kp(s){s!==void 0&&(Wu=s);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(s){return s*nr}function $p(s){return s*ms}function jp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Qp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ya(s){return Math.pow(2,Math.floor(Math.log2(s)))}function em(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Oh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Lr={DEG2RAD:nr,RAD2DEG:ms,generateUUID:Yn,clamp:at,euclideanModulo:Nh,mapLinear:kp,inverseLerp:Hp,lerp:sa,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Kp,degToRad:Jp,radToDeg:$p,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:Ya,setQuaternionFromProperEuler:em,normalize:Oh,denormalize:Uh},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let b=Math.acos(p),E=Math.sin(b);g=Math.sin(g*b)/E,o=Math.sin(o*b)/E,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new L,Xu=new Dt,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],b=i[1],E=i[4],v=i[7],A=i[2],M=i[5],_=i[8];return r[0]=a*x+o*b+l*A,r[3]=a*p+o*E+l*M,r[6]=a*g+o*v+l*_,r[1]=c*x+h*b+u*A,r[4]=c*p+h*E+u*M,r[7]=c*g+h*v+u*_,r[2]=d*x+f*b+m*A,r[5]=d*p+f*E+m*M,r[8]=d*g+f*v+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new rt,qu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let s={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fn]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}var lt=tm();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bs,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=or("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(vc(i[a].image)):r.push(vc(i[a]))}else r=vc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function vc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var im=0,Mc=new L,Zt=class s extends Wn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=Yt,a=ui,o=Un,l=vn,c=s.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Yn(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Mh;Zt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,A=(g+1)/2,M=(h+d)/4,_=(u+x)/4,T=(m+p)/4;return E>v&&E>A?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=M/n,r=_/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=M/i,r=T/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=T/r),this.set(n,i,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ki.crossVectors(n,bn),ki.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ki.crossVectors(n,bn)),ki.normalize(),oo.crossVectors(bn,ki),i[0]=ki.x,i[4]=oo.x,i[8]=bn.x,i[1]=ki.y,i[5]=oo.y,i[9]=bn.y,i[2]=ki.z,i[6]=oo.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],b=n[3],E=n[7],v=n[11],A=n[15],M=i[0],_=i[4],T=i[8],D=i[12],C=i[1],B=i[5],H=i[9],U=i[13],V=i[2],J=i[6],ne=i[10],q=i[14],ee=i[3],I=i[7],ie=i[11],me=i[15];return r[0]=a*M+o*C+l*V+c*ee,r[4]=a*_+o*B+l*J+c*I,r[8]=a*T+o*H+l*ne+c*ie,r[12]=a*D+o*U+l*q+c*me,r[1]=h*M+u*C+d*V+f*ee,r[5]=h*_+u*B+d*J+f*I,r[9]=h*T+u*H+d*ne+f*ie,r[13]=h*D+u*U+d*q+f*me,r[2]=m*M+x*C+p*V+g*ee,r[6]=m*_+x*B+p*J+g*I,r[10]=m*T+x*H+p*ne+g*ie,r[14]=m*D+x*U+p*q+g*me,r[3]=b*M+E*C+v*V+A*ee,r[7]=b*_+E*B+v*J+A*I,r[11]=b*T+E*H+v*ne+A*ie,r[15]=b*D+E*U+v*q+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=l*f-c*d,E=o*f-c*u,v=o*d-l*u,A=a*f-c*h,M=a*d-l*h,_=a*u-o*h;return t*(x*b-p*E+g*v)-n*(m*b-p*A+g*M)+i*(m*E-x*A+g*_)-r*(m*v-x*M+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*o-n*a,E=t*l-i*a,v=t*c-r*a,A=n*l-i*o,M=n*c-r*o,_=i*c-r*l,T=h*x-u*m,D=h*p-d*m,C=h*g-f*m,B=u*p-d*x,H=u*g-f*x,U=d*g-f*p,V=b*U-E*H+v*B+A*C-M*D+_*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return e[0]=(o*U-l*H+c*B)*J,e[1]=(i*H-n*U-r*B)*J,e[2]=(x*_-p*M+g*A)*J,e[3]=(d*M-u*_-f*A)*J,e[4]=(l*C-a*U-c*D)*J,e[5]=(t*U-i*C+r*D)*J,e[6]=(p*v-m*_-g*E)*J,e[7]=(h*_-d*v+f*E)*J,e[8]=(a*H-o*C+c*T)*J,e[9]=(n*C-t*H-r*T)*J,e[10]=(m*M-x*v+g*b)*J,e[11]=(u*v-h*M-f*b)*J,e[12]=(o*D-a*B-l*T)*J,e[13]=(t*B-n*D+i*T)*J,e[14]=(x*E-m*A-p*b)*J,e[15]=(h*A-u*E+d*b)*J,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,b=l*c,E=l*h,v=l*u,A=n.x,M=n.y,_=n.z;return i[0]=(1-(x+g))*A,i[1]=(f+v)*A,i[2]=(m-E)*A,i[3]=0,i[4]=(f-v)*M,i[5]=(1-(d+g))*M,i[6]=(p+b)*M,i[7]=0,i[8]=(m+E)*_,i[9]=(p-b)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zs.set(i[0],i[1],i[2]).length(),o=zs.set(i[4],i[5],i[6]).length(),l=zs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Dn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ar)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Dn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ar)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new L,kn=new et,sm=new L(0,0,0),rm=new L(1,1,1),ki=new L,oo=new L,bn=new L,Zu=new et,Ku=new Dt,ti=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},am=0,Ju=new L,ks=new Dt,gi=new et,lo=new L,Wr=new L,om=new L,lm=new Dt,$u=new L(1,0,0),ju=new L(0,1,0),Qu=new L(0,0,1),ed={type:"added"},cm={type:"removed"},Hs={type:"childadded",child:null},Sc={type:"childremoved",child:null},bc=!0,Tc=!0,Nt=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new ti,n=new Dt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new rt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Wr,lo,this.up):gi.lookAt(lo,Wr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(gi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=e}};Nt.DEFAULT_UP=new L(0,1,0);var bt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Ec(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Nh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ec(a,r,e+1/3),this.g=Ec(a,r,e),this.b=Ec(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return lt.workingToColorSpace(cn.copy(this),e),Math.round(at(cn.r*255,0,255))*65536+Math.round(at(cn.g*255,0,255))*256+Math.round(at(cn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=zt){lt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(os),Hn.s===0&&(Hn.h=os.h),os.s===0&&(os.h=Hn.h);let n=sa(Hn.h,os.h,t),i=sa(Hn.s,os.s,t),r=sa(Hn.l,os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ve;Ve.NAMES=bf;var bi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new L,_i=new L,wc=new L,xi=new L,Gs=new L,Vs=new L,td=new L,Ac=new L,Rc=new L,Cc=new L,Pc=new _t,Ic=new _t,Lc=new _t,gs=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),_i.subVectors(n,t),wc.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(_i),l=Gn.dot(wc),c=_i.dot(_i),h=_i.dot(wc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Pc.setScalar(0),Ic.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),_i.subVectors(e,t),Gn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Gn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Gs.subVectors(i,n),Vs.subVectors(r,n),Ac.subVectors(e,n);let l=Gs.dot(Ac),c=Vs.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,i);let h=Gs.dot(Rc),u=Vs.dot(Rc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);Cc.subVectors(e,r);let f=Gs.dot(Cc),m=Vs.dot(Cc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Vs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return td.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(td,o);let g=1/(p+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xr),ho.subVectors(this.max,Xr),Ws.subVectors(e.a,Xr),Xs.subVectors(e.b,Xr),qs.subVectors(e.c,Xr),!Dc(um,Ws,Xs,qs,ho)))return!1;Hi.subVectors(Xs,Ws),Gi.subVectors(qs,Xs),ls.subVectors(Ws,qs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return Dc(t,Ws,Xs,qs,ho)?(uo.crossVectors(Hi,Gi),t=[uo.x,uo.y,uo.z],Dc(t,Ws,Xs,qs,ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,co=new An,Ws=new L,Xs=new L,qs=new L,Hi=new L,Gi=new L,ls=new L,Xr=new L,ho=new L,uo=new L,cs=new L,um=[1,0,0,0,1,0,0,0,1];function Dc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){cs.fromArray(s,r);let o=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wt=new L,fo=new ce,dm=0,kt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oh(e,this.array)}};var ur=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fm=new An,qr=new L,Nc=new L,gn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Nc)),this.expandByPoint(qr.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,In=new et,Uc=new Nt,Ys=new L,Tn=new An,Yr=new An,Jn=new L,po=new L,mo=new L,Pt=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?dr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,Tn.min),mo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(Tn.min,Yr.min),mo.addVectors(Tn.max,Yr.max),Tn.expandByPoint(po),Tn.expandByPoint(mo)):(Tn.expandByPoint(Yr.min),Tn.expandByPoint(Yr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),Jn.add(Ys)),i=Math.max(i,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let h=new L,u=new L,d=new L,f=new ce,m=new ce,x=new ce,p=new L,g=new L;function b(D,C,B){c[D]=c[C]=c[B]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,B),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let H=1/(m.x*x.y-x.x*m.y);isFinite(H)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(H),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(H),o[D].add(p),o[C].add(p),o[B].add(p),l[D].add(g),l[C].add(g),l[B].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,C=E.length;D<C;++D){let B=E[D],H=B.start,U=B.count;for(let V=H,J=Math.min(e.count,H+U);V<J;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new L,A=new L,M=new L,_=new L;function T(D){M.fromBufferAttribute(i,D),_.copy(M);let C=o[D];v.copy(C),v.sub(M.multiplyScalar(M.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),A.crossVectors(_,C);let H=A.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,H)}for(let D=0,C=n.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new kt(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var dn=new L,ni=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oh(e,this.data.array)}},Oc=new L,mm=new L,gm=new rt,En=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Oc.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),i=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_m=0,en=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Rr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xi=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Zr=new L,Ks=new L,Js=new L,$s=new ce,Kr=new ce,Tf=new et,go=new L,Jr=new L,_o=new L,id=new ce,Fc=new ce,sd=new ce,_s=class extends Nt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ti(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new ni(n,3,0,!1)),Zs.setAttribute("uv",new ni(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;xo(go.set(-.5,-.5,0),Js,a,Ks,i,r),xo(Jr.set(.5,-.5,0),Js,a,Ks,i,r),xo(_o.set(.5,.5,0),Js,a,Ks,i,r),id.set(0,0),Fc.set(1,0),sd.set(1,1);let o=e.ray.intersectTriangle(go,Jr,_o,!1,Zr);if(o===null&&(xo(Jr.set(-.5,.5,0),Js,a,Ks,i,r),Fc.set(0,1),o=e.ray.intersectTriangle(go,_o,Jr,!1,Zr),o===null))return;let l=e.ray.origin.distanceTo(Zr);l<e.near||l>e.far||t.push({distance:l,point:Zr.clone(),uv:gs.getInterpolation(Zr,go,Jr,_o,id,Fc,sd,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xo(s,e,t,n,i,r){$s.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Kr.x=r*$s.x-i*$s.y,Kr.y=i*$s.x+r*$s.y):Kr.copy($s),s.copy(e),s.x+=Kr.x,s.y+=Kr.y,s.applyMatrix4(Tf)}var vi=new L,Bc=new L,yo=new L,vo=new L,Ei=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Bc.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=vo.dot(this.direction),l=-vo.dot(yo),c=vo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bc).addScaledVector(yo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,b=n.y-a.y,E=n.z-a.z,v=Math.abs(l),A=Math.abs(c),M=Math.abs(h),_,T,D,C,B,H,U,V,J,ne,q,ee;if(v>=A&&v>=M?(D=l,H=u,J=m,ee=g,l>=0?(_=c,T=h,C=d,B=f,U=x,V=p,ne=b,q=E):(_=h,T=c,C=f,B=d,U=p,V=x,ne=E,q=b)):A>=M?(D=c,H=d,J=x,ee=b,c>=0?(_=h,T=l,C=f,B=u,U=p,V=m,ne=E,q=g):(_=l,T=h,C=u,B=f,U=m,V=p,ne=g,q=E)):(D=h,H=f,J=p,ee=E,h>=0?(_=l,T=c,C=u,B=d,U=m,V=x,ne=g,q=b):(_=c,T=l,C=d,B=u,U=x,V=m,ne=b,q=g)),D===0)return null;let I=_/D,ie=T/D,me=1/D,ve=C-I*H,He=B-ie*H,X=U-I*J,Me=V-ie*J,Ae=ne-I*ee,Ue=q-ie*ee,pe=Ae*Me-Ue*X,Ne=ve*Ue-He*Ae,xt=X*He-Me*ve;if(i){if(pe<0||Ne<0||xt<0)return null}else if((pe<0||Ne<0||xt<0)&&(pe>0||Ne>0||xt>0))return null;let qe=pe+Ne+xt;if(qe===0)return null;let it=me*(pe*H+Ne*J+xt*ee);return(qe>0?it<0:it>0)?null:this.at(it/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new et,hs=new Ei,Mo=new gn,ad=new L,So=new L,bo=new L,To=new L,od=new L,ld=new L,cd=new L,Eo=new ce,wo=new ce,Ao=new ce,zc=new _t,Ro=new _t,hd=new L,Co=new L,nt=class extends Nt{constructor(e=new Pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(zc.fromBufferAttribute(a[c],t),o?Ro.addScaledVector(zc,u):Ro.addScaledVector(zc.sub(n),u))}n.add(Ro)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Mo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Mo,ad)===null||hs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),hs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],b=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,A=E;v<A;v+=3){let M=o.getX(v),_=o.getX(v+1),T=o.getX(v+2);i=Po(this,g,e,n,c,h,u,M,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);i=Po(this,a,e,n,c,h,u,b,E,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],b=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,A=E;v<A;v+=3){let M=v,_=v+1,T=v+2;i=Po(this,g,e,n,c,h,u,M,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=p,E=p+1,v=p+2;i=Po(this,a,e,n,c,h,u,b,E,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function xm(s,e,t,n,i,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ci,o),l===null)return null;Co.copy(o),Co.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:s}}function Po(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,So),s.getVertexAttribute("position",l,bo),s.getVertexAttribute("position",c,To);let h=xm(s,e,t,n,So,bo,To,hd);if(h){let u=new L;gs.getBarycoord(hd,So,bo,To,u),i&&(s.getVertexAttribute("uv",o,Eo),s.getVertexAttribute("uv",l,wo),s.getVertexAttribute("uv",c,Ao),h.uv=new ce().addScaledVector(Eo,u.x).addScaledVector(wo,u.y).addScaledVector(Ao,u.z)),r&&(s.getVertexAttribute("uv1",o,Eo),s.getVertexAttribute("uv1",l,wo),s.getVertexAttribute("uv1",c,Ao),h.uv1=new ce().addScaledVector(Eo,u.x).addScaledVector(wo,u.y).addScaledVector(Ao,u.z)),a&&(s.getVertexAttribute("normal",o,od),s.getVertexAttribute("normal",l,ld),s.getVertexAttribute("normal",c,cd),h.normal=new L().addScaledVector(od,u.x).addScaledVector(ld,u.y).addScaledVector(cd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};gs.getNormal(So,bo,To,d.normal),h.face=d,h.barycoord=u}return h}var $r=new _t,ud=new _t,dd=new _t,fd=new _t,jr=new _t,Io=new L,kc=new gn,pd=new et,Hc=new Ei,qi=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(i),e.ray.intersectsSphere(kc)!==!1&&(pd.copy(i).invert(),Hc.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(jr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,jr),n.x=jr.x,n.y=jr.y,n.z=jr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ud.fromBufferAttribute(i.attributes.skinIndex,e),dd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=dd.getComponent(r);if(a!==0){let o=ud.getComponent(r);fd.copy($r).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(fd,a)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},Yi=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fr=class extends Zt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new et,ym=new et,wi=class s{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ym;md.multiplyMatrices(o,t[r]),md.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fr(t,e,e,Un,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new Yi),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ai=class extends kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new et,gd=new et,Lo=[],_d=new An,vm=new et,Qr=new nt,ea=new gn,xs=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),_d.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),ea.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,js),gd.multiplyMatrices(n,js),Qr.matrixWorld=gd,Qr.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,t.push(l)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(i*this.count),i,this.count,wl,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new gn,Mm=new ce(.5,.5),Do=new L,Zi=class{constructor(e=new En,t=new En,n=new En,i=new En,r=new En,a=new En){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],b=r[12],E=r[13],v=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,g-m,A-b).normalize(),i[1].setComponents(c+a,f+h,g+m,A+b).normalize(),i[2].setComponents(c+o,f+u,g+x,A+E).normalize(),i[3].setComponents(c-o,f-u,g-x,A-E).normalize(),n)i[4].setComponents(l,d,p,v).normalize(),i[5].setComponents(c-l,f-d,g-p,A-v).normalize();else if(i[4].setComponents(c-l,f-d,g-p,A-v).normalize(),t===Dn)i[5].setComponents(c+l,f+d,g+p,A+v).normalize();else if(t===ar)i[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Mm.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Do.x=i.normal.x>0?e.max.x:e.min.x,Do.y=i.normal.y>0?e.max.y:e.min.y,Do.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new et,sl=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Zi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ri=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new L,al=new L,yd=new et,ta=new Ei,No=new gn,Gc=new L,vd=new L,ys=class extends Nt{constructor(e=new Pt,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)rl.fromBufferAttribute(t,i-1),al.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rl.distanceTo(al);e.setAttribute("lineDistance",new pt(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;yd.copy(i).invert(),ta.copy(e.ray).applyMatrix4(yd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),b=h.getX(x+1),E=Uo(this,e,ta,l,g,b,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=Uo(this,e,ta,l,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=Uo(this,e,ta,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Uo(this,e,ta,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(rl.fromBufferAttribute(o,i),al.fromBufferAttribute(o,r),t.distanceSqToSegment(rl,al,Gc,vd)>n)return;Gc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gc);if(!(c<e.near||c>e.far))return{distance:c,point:vd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Md=new L,Sd=new L,Ki=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Md.fromBufferAttribute(t,i),Sd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Md.distanceTo(Sd);e.setAttribute("lineDistance",new pt(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new et,eh=new Ei,Oo=new gn,Fo=new L,da=class extends Nt{constructor(e=new Pt,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;bd.copy(i).invert(),eh.copy(e.ray).applyMatrix4(bd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);Fo.fromBufferAttribute(u,p),Td(Fo,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Fo.fromBufferAttribute(u,m),Td(Fo,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(s,e,t,n,i,r,a){let o=eh.distanceSqToPoint(s);if(o<t){let l=new L;eh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends Zt{constructor(e=[],t=Oi,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends Zt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Zt{constructor(e,t,n=Xn,i,r,a,o=Ct,l=Ct,c,h=ei,u=1){if(h!==ei&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Ci{constructor(e,t=Xn,n=Oi,i,r,a=Ct,o=Ct,l,c=ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},si=class s extends Pt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function m(x,p,g,b,E,v,A,M,_,T,D){let C=v/_,B=A/T,H=v/2,U=A/2,V=M/2,J=_+1,ne=T+1,q=0,ee=0,I=new L;for(let ie=0;ie<ne;ie++){let me=ie*B-U;for(let ve=0;ve<J;ve++){let He=ve*C-H;I[x]=He*b,I[p]=me*E,I[g]=V,c.push(I.x,I.y,I.z),I[x]=0,I[p]=0,I[g]=M>0?1:-1,h.push(I.x,I.y,I.z),u.push(ve/_),u.push(1-ie/T),q+=1}}for(let ie=0;ie<T;ie++)for(let me=0;me<_;me++){let ve=d+me+J*ie,He=d+me+J*(ie+1),X=d+(me+1)+J*(ie+1),Me=d+(me+1)+J*ie;l.push(ve,He,Me),l.push(He,X,Me),ee+=6}o.addGroup(f,ee,D),f+=ee,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _n=class s extends Pt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function b(){let v=new L,A=new L,M=0,_=(t-e)/n;for(let T=0;T<=r;T++){let D=[],C=T/r,B=C*(t-e)+e;for(let H=0;H<=i;H++){let U=H/i,V=U*l+o,J=Math.sin(V),ne=Math.cos(V);A.x=B*J,A.y=-C*n+p,A.z=B*ne,u.push(A.x,A.y,A.z),v.set(J,_,ne).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-C),D.push(m++)}x.push(D)}for(let T=0;T<i;T++)for(let D=0;D<r;D++){let C=x[D][T],B=x[D+1][T],H=x[D+1][T+1],U=x[D][T+1];(e>0||D!==0)&&(h.push(C,B,U),M+=3),(t>0||D!==r-1)&&(h.push(B,H,U),M+=3)}c.addGroup(g,M,0),g+=M}function E(v){let A=m,M=new ce,_=new L,T=0,D=v===!0?e:t,C=v===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let B=m;for(let H=0;H<=i;H++){let V=H/i*l+o,J=Math.cos(V),ne=Math.sin(V);_.x=D*ne,_.y=p*C,_.z=D*J,u.push(_.x,_.y,_.z),d.push(0,C,0),M.x=J*.5+.5,M.y=ne*.5*C+.5,f.push(M.x,M.y),m++}for(let H=0;H<i;H++){let U=A+H,V=B+H;v===!0?h.push(V,V+1,U):h.push(V+1,V,U),T+=3}c.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class s extends _n{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bo=new L,zo=new L,Vc=new L,ko=new gs,_a=class extends Pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(nr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:p,c:g}=ko;if(x.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ko.getNormal(Vc),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let E=(b+1)%3,v=u[b],A=u[E],M=ko[h[b]],_=ko[h[E]],T=`${v}_${A}`,D=`${A}_${v}`,C=d.get(D);C?(Vc.dot(C.normal)<=r&&(f.push(M.x,M.y,M.z),f.push(_.x,_.y,_.z)),d.set(D,null)):d.has(T)||d.set(T,{index0:c[b],index1:c[E],normal:Vc.clone()})}}for(let m of d.values())if(m){let{index0:x,index1:p}=m;Bo.fromBufferAttribute(o,x),zo.fromBufferAttribute(o,p),f.push(Bo.x,Bo.y,Bo.z),f.push(zo.x,zo.y,zo.z)}this.setAttribute("position",new pt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ce:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,l=new et;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(at(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends mr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ed=new L,wd=new L,Wc=new Fh,Xc=new Fh,qc=new Fh,Ji=class extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(wd.subVectors(i[0],i[1]).add(i[0]),c=wd);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ed.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),Xc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),qc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Sm(s,e){let t=1-s;return t*t*e}function bm(s,e){return 2*(1-s)*s*e}function Tm(s,e){return s*s*e}function ra(s,e,t,n){return Sm(s,e)+bm(s,t)+Tm(s,n)}function Em(s,e){let t=1-s;return t*t*t*e}function wm(s,e){let t=1-s;return 3*t*t*s*e}function Am(s,e){return 3*(1-s)*s*s*e}function Rm(s,e){return s*s*s*e}function aa(s,e,t,n,i){return Em(s,e)+wm(s,t)+Am(s,n)+Rm(s,i)}var xa=class extends Rn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,i.x,r.x,a.x,o.x),aa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Rn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,i.x,r.x,a.x,o.x),aa(e,i.y,r.y,a.y,o.y),aa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Rn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends Rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Rn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ra(e,i.x,r.x,a.x),ra(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends Rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ra(e,i.x,r.x,a.x),ra(e,i.y,r.y,a.y),ra(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ad(o,l.x,c.x,h.x,u.x),Ad(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Ji,CubicBezierCurve:xa,CubicBezierCurve3:ll,EllipseCurve:mr,LineCurve:ya,LineCurve3:gr,QuadraticBezierCurve:va,QuadraticBezierCurve3:vs,SplineCurve:Ms}),_r=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ma=class extends _r{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new va(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new xa(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ms(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new mr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends Ma{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ma().fromJSON(i))}return this}};function Cm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ef(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nm(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Sa(r,a,t,o,l,c,0),a}function Ef(s,e,t,n,i){let r;if(i===Xm(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rd(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rd(a/n|0,s[a],s[a+1],r);return r&&xr(r,r.next)&&(Ta(r),r=r.next),r}function bs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(xr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&zm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Im(s,n,i,r):Pm(s)){e.push(l.i,s.i,c.i),Ta(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Lm(bs(s),e),Sa(s,e,t,n,i,r,2)):a===2&&Dm(s,e,t,n,i,r):Sa(bs(s),e,t,n,i,r,1);break}}}function Pm(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&na(i,o,r,l,a,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Im(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ot(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),g=th(f,m,e,t,n),b=th(x,p,e,t,n),E=s.prevZ,v=s.nextZ;for(;E&&E.z>=g&&v&&v.z<=b;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&na(o,h,l,u,c,d,E.x,E.y)&&Ot(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==a&&na(o,h,l,u,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&na(o,h,l,u,c,d,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==a&&na(o,h,l,u,c,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!xr(n,i)&&Af(n,t,t.next,i)&&ba(n,i)&&ba(i,n)&&(e.push(n.i,t.i,i.i),Ta(t),Ta(t.next),t=s=i),t=t.next}while(t!==s);return bs(t)}function Dm(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=Rf(a,o);a=bs(a,a.next),l=bs(l,l.next),Sa(a,e,t,n,i,r,0),Sa(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Nm(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Ef(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Hm(c))}i.sort(Um);for(let r=0;r<i.length;r++)t=Om(i[r],t);return t}function Um(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Om(s,e){let t=Fm(s,e);if(!t)return e;let n=Rf(t,s);return bs(n,n.next),bs(t,t.next)}function Fm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(xr(s,t))return t;do{if(xr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ba(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Bm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Bm(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function zm(s,e,t,n){let i=s;do i.z===0&&(i.z=th(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,km(i)}function km(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function th(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Hm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function na(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&wf(s,e,t,n,i,r,a,o)}function Gm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Vm(s,e)&&(ba(s,e)&&ba(e,s)&&Wm(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||xr(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function xr(s,e){return s.x===e.x&&s.y===e.y}function Af(s,e,t,n){let i=Go(Ot(s,e,t)),r=Go(Ot(s,e,n)),a=Go(Ot(t,n,s)),o=Go(Ot(t,n,e));return!!(i!==r&&a!==o||i===0&&Ho(s,t,e)||r===0&&Ho(s,n,e)||a===0&&Ho(t,s,n)||o===0&&Ho(t,e,n))}function Ho(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Go(s){return s>0?1:s<0?-1:0}function Vm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ba(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function Wm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Rf(s,e){let t=nh(s.i,s.x,s.y),n=nh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rd(s,e,t,n){let i=nh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ih=class{static triangulate(e,t,n=2){return Cm(e,t,n)}},ds=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Cd(e),Pd(n,e);let a=e.length;t.forEach(Cd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Pd(n,t[l]);let o=ih.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Pd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var yr=class s extends Pt{constructor(e=new Ss([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:qm,E,v=!1,A,M,_,T;if(g){E=g.getSpacedPoints(h),v=!0,d=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,oe),M=new L,_=new L,T=new L}d||(p=0,f=0,m=0,x=0);let D=o.extractPoints(c),C=D.shape,B=D.holes;!ds.isClockWise(C)&&(C=C.reverse());for(let oe=0,ge=B.length;oe<ge;oe++){let de=B[oe];ds.isClockWise(de)&&(B[oe]=de.reverse())}function U(oe){let de=10000000000000001e-36,Re=oe[0];for(let ye=1;ye<=oe.length;ye++){let Te=ye%oe.length,ae=oe[Te],Ce=ae.x-Re.x,$e=ae.y-Re.y,ut=Ce*Ce+$e*$e,N=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(Re.x),Math.abs(Re.y)),St=de*N*N;if(ut<=St){oe.splice(Te,1),ye--;continue}Re=ae}}U(C),B.forEach(U);let V=B.length,J=C;for(let oe=0;oe<V;oe++){let ge=B[oe];C=C.concat(ge)}function ne(oe,ge,de){return ge||Ke("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ge,de)}let q=C.length;function ee(oe,ge,de){let Re,ye,Te,ae=oe.x-ge.x,Ce=oe.y-ge.y,$e=de.x-oe.x,ut=de.y-oe.y,N=ae*ae+Ce*Ce,St=ae*ut-Ce*$e;if(Math.abs(St)>Number.EPSILON){let tt=Math.sqrt(N),je=Math.sqrt($e*$e+ut*ut),fe=ge.x-Ce/tt,yt=ge.y+ae/tt,We=de.x-ut/je,ze=de.y+$e/je,w=((We-fe)*ut-(ze-yt)*$e)/(ae*ut-Ce*$e);Re=fe+ae*w-oe.x,ye=yt+Ce*w-oe.y;let y=Re*Re+ye*ye;if(y<=2)return new ce(Re,ye);Te=Math.sqrt(y/2)}else{let tt=!1;ae>Number.EPSILON?$e>Number.EPSILON&&(tt=!0):ae<-Number.EPSILON?$e<-Number.EPSILON&&(tt=!0):Math.sign(Ce)===Math.sign(ut)&&(tt=!0),tt?(Re=-Ce,ye=ae,Te=Math.sqrt(N)):(Re=ae,ye=Ce,Te=Math.sqrt(N/2))}return new ce(Re/Te,ye/Te)}let I=[];for(let oe=0,ge=J.length,de=ge-1,Re=oe+1;oe<ge;oe++,de++,Re++)de===ge&&(de=0),Re===ge&&(Re=0),I[oe]=ee(J[oe],J[de],J[Re]);let ie=[],me,ve=I.concat();for(let oe=0,ge=V;oe<ge;oe++){let de=B[oe];me=[];for(let Re=0,ye=de.length,Te=ye-1,ae=Re+1;Re<ye;Re++,Te++,ae++)Te===ye&&(Te=0),ae===ye&&(ae=0),me[Re]=ee(de[Re],de[Te],de[ae]);ie.push(me),ve=ve.concat(me)}let He;if(p===0)He=ds.triangulateShape(J,B);else{let oe=[],ge=[];for(let de=0;de<p;de++){let Re=de/p,ye=f*Math.cos(Re*Math.PI/2),Te=m*Math.sin(Re*Math.PI/2)+x;for(let ae=0,Ce=J.length;ae<Ce;ae++){let $e=ne(J[ae],I[ae],Te);Ne($e.x,$e.y,-ye),Re===0&&oe.push($e)}for(let ae=0,Ce=V;ae<Ce;ae++){let $e=B[ae];me=ie[ae];let ut=[];for(let N=0,St=$e.length;N<St;N++){let tt=ne($e[N],me[N],Te);Ne(tt.x,tt.y,-ye),Re===0&&ut.push(tt)}Re===0&&ge.push(ut)}}He=ds.triangulateShape(oe,ge)}let X=He.length,Me=m+x;for(let oe=0;oe<q;oe++){let ge=d?ne(C[oe],ve[oe],Me):C[oe];v?(_.copy(A.normals[0]).multiplyScalar(ge.x),M.copy(A.binormals[0]).multiplyScalar(ge.y),T.copy(E[0]).add(_).add(M),Ne(T.x,T.y,T.z)):Ne(ge.x,ge.y,0)}for(let oe=1;oe<=h;oe++)for(let ge=0;ge<q;ge++){let de=d?ne(C[ge],ve[ge],Me):C[ge];v?(_.copy(A.normals[oe]).multiplyScalar(de.x),M.copy(A.binormals[oe]).multiplyScalar(de.y),T.copy(E[oe]).add(_).add(M),Ne(T.x,T.y,T.z)):Ne(de.x,de.y,u/h*oe)}for(let oe=p-1;oe>=0;oe--){let ge=oe/p,de=f*Math.cos(ge*Math.PI/2),Re=m*Math.sin(ge*Math.PI/2)+x;for(let ye=0,Te=J.length;ye<Te;ye++){let ae=ne(J[ye],I[ye],Re);Ne(ae.x,ae.y,u+de)}for(let ye=0,Te=B.length;ye<Te;ye++){let ae=B[ye];me=ie[ye];for(let Ce=0,$e=ae.length;Ce<$e;Ce++){let ut=ne(ae[Ce],me[Ce],Re);v?Ne(ut.x,ut.y+E[h-1].y,E[h-1].x+de):Ne(ut.x,ut.y,u+de)}}}Ae(),Ue();function Ae(){let oe=i.length/3;if(d){let ge=0,de=q*ge;for(let Re=0;Re<X;Re++){let ye=He[Re];xt(ye[2]+de,ye[1]+de,ye[0]+de)}ge=h+p*2,de=q*ge;for(let Re=0;Re<X;Re++){let ye=He[Re];xt(ye[0]+de,ye[1]+de,ye[2]+de)}}else{for(let ge=0;ge<X;ge++){let de=He[ge];xt(de[2],de[1],de[0])}for(let ge=0;ge<X;ge++){let de=He[ge];xt(de[0]+q*h,de[1]+q*h,de[2]+q*h)}}n.addGroup(oe,i.length/3-oe,0)}function Ue(){let oe=i.length/3,ge=0;pe(J,ge),ge+=J.length;for(let de=0,Re=B.length;de<Re;de++){let ye=B[de];pe(ye,ge),ge+=ye.length}n.addGroup(oe,i.length/3-oe,1)}function pe(oe,ge){let de=oe.length;for(;--de>=0;){let Re=de,ye=de-1;ye<0&&(ye=oe.length-1);for(let Te=0,ae=h+p*2;Te<ae;Te++){let Ce=q*Te,$e=q*(Te+1),ut=ge+Re+Ce,N=ge+ye+Ce,St=ge+ye+$e,tt=ge+Re+$e;qe(ut,N,St,tt)}}}function Ne(oe,ge,de){l.push(oe),l.push(ge),l.push(de)}function xt(oe,ge,de){it(oe),it(ge),it(de);let Re=i.length/3,ye=b.generateTopUV(n,i,Re-3,Re-2,Re-1);ht(ye[0]),ht(ye[1]),ht(ye[2])}function qe(oe,ge,de,Re){it(oe),it(ge),it(Re),it(ge),it(de),it(Re);let ye=i.length/3,Te=b.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);ht(Te[0]),ht(Te[1]),ht(Te[3]),ht(Te[1]),ht(Te[2]),ht(Te[3])}function it(oe){i.push(l[oe*3+0]),i.push(l[oe*3+1]),i.push(l[oe*3+2])}function ht(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cl[i.type]().fromJSON(i)),new s(n,e.options)}},qm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-m),new ce(x,1-g)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-m),new ce(p,1-g)]}};function Ym(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class s extends Pt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,d=new ce,f=new L,m=new L,x=new L,p=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let E=n+b*h*i,v=Math.sin(E),A=Math.cos(E);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let _=l[3*M+0]*v,T=l[3*M+1],D=l[3*M+0]*A;c.push(_,T,D)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let v=E+b*e.length,A=v,M=v+e.length,_=v+e.length+1,T=v+1;r.push(A,M,T),r.push(_,T,M)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var ri=class s extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let b=g*d-a;for(let E=0;E<c;E++){let v=E*u-r;m.push(v,-b,0),x.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let E=b+c*g,v=b+c*(g+1),A=b+1+c*(g+1),M=b+1+c*g;f.push(E,v,M),f.push(v,A,M)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var vr=class s extends Pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let b=[],E=g/n,v=a+E*o,A=e*Math.cos(v),M=Math.sqrt(e*e-A*A),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let D=T/t,C=i+D*r;u.x=-M*Math.cos(C),u.y=A,u.z=M*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(D+_,1-E),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let E=h[g][b+1],v=h[g][b],A=h[g+1][b],M=h[g+1][b+1];(g!==0||a>0)&&f.push(E,v,M),(g!==n-1||l<Math.PI)&&f.push(v,A,M)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ea=class s extends Pt{constructor(e=new vs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ce,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function x(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),b(),g()}function p(E){h=e.getPointAt(E/t,h);let v=a.normals[E],A=a.binormals[E];for(let M=0;M<=i;M++){let _=M/i*Math.PI*2,T=Math.sin(_),D=-Math.cos(_);l.x=D*v.x+T*A.x,l.y=D*v.y+T*A.y,l.z=D*v.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=t;E++)for(let v=1;v<=i;v++){let A=(i+1)*(E-1)+(v-1),M=(i+1)*E+(v-1),_=(i+1)*E+v,T=(i+1)*(E-1)+v;m.push(A,M,T),m.push(M,_,T)}}function b(){for(let E=0;E<=t;E++)for(let v=0;v<=i;v++)c.x=E/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Es=class extends en{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Id(i))i.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Id(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function hn(s){let e={};for(let t=0;t<s.length;t++){let n=Ls(s[t]);for(let i in n)e[i]=n[i]}return e}function Id(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Cf={clone:Ls,merge:hn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ul=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function $m(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ld(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function jm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=e,o=2*t-n;break;case Qc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=e,l=2*n-t;break;case Qc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,b=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+b*a[c+A]+E*a[l+A]+v*a[u+A];return r}},pl=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ml=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends oi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*d+m*2,b=u[g],E=u[g+1],v=e*d+m*2,A=h[v],M=h[v+1],_=e0(n,t,b,A,i);r[m]=Pf(_,x,E,M,p)}return r}};function Pf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Qm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function e0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Pf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ia(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ps:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ia(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ia(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&zp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Nd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ps;var Pi=class extends xn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=fs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};Aa.prototype.ValueTypeName="color";var Ii=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="number";var _l=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Li=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends xn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=fs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};$i.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],i=hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(n0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=$m(l);l=Ld(l,1,h),c=Ld(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ii(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return Aa;case"quaternion":return Li;case"bool":case"boolean":return Pi;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function n0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t0(s.type);if(s.times===void 0){let n=[],i=[];jm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ia(s.settings)&&(t.settings={inTangents:Wi(s.settings.inTangents,Float32Array),outTangents:Wi(s.settings.outTangents,Float32Array)}),t}var jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ud(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ud(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ud(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new xl,li=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},sh=class extends Error{constructor(e,t){super(e),this.response=t}},Mr=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:i});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Mi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){b();function b(){u.read().then(({done:E,value:v})=>{if(E)g.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let M=0,_=h.length;M<_;M++){let T=h[M];T.onProgress&&T.onProgress(A)}g.enqueue(v),b()}},E=>{g.error(E)})}}});return new Response(p)}else throw new sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{jn.add(`file:${e}`,c);let h=Mi[e];delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=new WeakMap,yl=class extends li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qs.get(a);u===void 0&&(u=[],Qs.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=or("img");function l(){h(),t&&t(this);let u=Qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),jn.remove(`image:${e}`);let d=Qs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ca=class extends li{constructor(e){super(e)}load(e,t,n,i){let r=new Zt,a=new yl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Sr=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Yc=new et,Od=new L,Fd=new L,br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vo=new L,Wo=new Dt,$n=new L,Pa=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Wo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vo,Wo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,$n.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Vi=new L,Bd=new ce,zd=new ce,Vt=class extends Pa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,zd),t.subVectors(zd,Bd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rh=class extends br{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ia=class extends Sr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ah=class extends br{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Cn=class extends Sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends Pa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends br{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zc=new WeakMap,La=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Zc.has(a)===!0?(i&&i(Zc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return jn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Zc.set(l,c),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=-90,tr=1,Tr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(er,tr,e,t);i.layers=this.layers,this.add(i);let r=new Vt(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new Vt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",i0=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",s0="[^"+zh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",kh),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],lh=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(n)||Xo.includes(t.objectIndex)||Xo.includes(i)||Xo.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=lh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Er=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ch=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Da=class extends Ki{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ve(n),i=new Ve(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,m=-o;d<=t;d++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let x=d===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Pt;h.setAttribute("position",new pt(l,3)),h.setAttribute("color",new pt(c,3));let u=new Ri({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Na=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hh(s,e,t,n){let i=u0(n);switch(t){case wh:return s*e;case wl:return s*e/i.components*i.byteLength;case Al:return s*e/i.components*i.byteLength;case ts:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case Ah:return s*e*3/i.components*i.byteLength;case Un:return s*e*4/i.components*i.byteLength;case Cl:return s*e*4/i.components*i.byteLength;case za:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(s,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(e,8)/2;case Nl:case Ul:case Fl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Va:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wa:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(s){switch(s){case vn:case Sh:return{byteLength:1,components:1};case Pr:case bh:case qn:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case Xn:case bl:case pn:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function f0(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform float backgroundBlurriness;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,M_=`#define DISTANCE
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
}`,S_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,O_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,B_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,k_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:T0,beginnormal_vertex:E0,bsdfs:w0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:O0,common:F0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rg,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:wg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Jg,shadowmap_vertex:$g,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:d_,background_vert:f_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:__,cube_frag:x_,depth_vert:y_,depth_frag:v_,distance_vert:M_,distance_frag:S_,equirect_vert:b_,equirect_frag:T_,linedashed_vert:E_,linedashed_frag:w_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:P_,meshmatcap_vert:I_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:O_,meshphysical_vert:F_,meshphysical_frag:B_,meshtoon_vert:z_,meshtoon_frag:k_,points_vert:H_,points_frag:G_,shadow_vert:V_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},Ja=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new si(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:As});r.uniforms.tEquirect.value=t;let a=new nt(i,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Yt),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},cc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new nt(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(s,e,t){return new Ja(s,{minFilter:ui,generateMipmaps:e,type:qn,colorSpace:fn,depthBuffer:t})}function Ur(s,e,t){return new ai({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:nn,blending:As,depthTest:!1,depthWrite:!1})}function Lf(s){return Ur(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(s){return Ur(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y_=256,Nf=256,Z_=512,Wh=class{constructor(e){this._cubeMapGenerator=new cc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ya(6/r),16),Y_),o=Math.min(2*a,Nf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=Yt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=K_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Oi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ya(i),Nf),Z_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function K_(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},pi={basic:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:hn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:hn([Ee.lights,Ee.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};pi.physical={uniforms:hn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var oc={r:0,b:0,g:0},J_=new et,ep=new rt;ep.set(-1,0,0,0,1,0,0,0,1);function $_(s,e,t,n,i,r){let a=new Ve(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Oi||_===es||_===Oa||_===Fa)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=e.get(M)}return M}function p(A){let M=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let T=A.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==T){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Wh(s)),_.renderTarget=m.fromTexture(M,T,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(A){let M=!1,_=x(A);_===null?E(a,o):_&&_.isColor&&(E(_,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(A,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new nt(new si(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ls(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ep),c.material.toneMapped=lt.getTransfer(_.colorSpace)!==Tt,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new nt(new ri(2,2),new ai({name:"BackgroundMaterial",uniforms:Ls(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(oc,Bh(s)),t.buffers.color.setClear(oc.r,oc.g,oc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:b,dispose:v}}function j_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(B,H,U,V,J){let ne=!1,q=u(B,V,U,H);r!==q&&(r=q,c(r.object)),ne=f(B,V,U,J),ne&&m(B,V,U,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,v(B,H,U,V),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,H,U,V){let J=V.wireframe===!0,ne=n[H.id];ne===void 0&&(ne={},n[H.id]=ne);let q=B.isInstancedMesh===!0?B.id:0,ee=ne[q];ee===void 0&&(ee={},ne[q]=ee);let I=ee[U.id];I===void 0&&(I={},ee[U.id]=I);let ie=I[J];return ie===void 0&&(ie=d(l()),I[J]=ie),ie}function d(B){let H=[],U=[],V=[];for(let J=0;J<t;J++)H[J]=0,U[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:V,object:B,attributes:{},index:null}}function f(B,H,U,V){let J=r.attributes,ne=H.attributes,q=0,ee=U.getAttributes();for(let I in ee)if(ee[I].location>=0){let me=J[I],ve=ne[I];if(ve===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(ve=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(ve=B.instanceColor)),me===void 0||me.attribute!==ve||ve&&me.data!==ve.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function m(B,H,U,V){let J={},ne=H.attributes,q=0,ee=U.getAttributes();for(let I in ee)if(ee[I].location>=0){let me=ne[I];me===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(me=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(me=B.instanceColor));let ve={};ve.attribute=me,me&&me.data&&(ve.data=me.data),J[I]=ve,q++}r.attributes=J,r.attributesNum=q,r.index=V}function x(){let B=r.newAttributes;for(let H=0,U=B.length;H<U;H++)B[H]=0}function p(B){g(B,0)}function g(B,H){let U=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;U[B]=1,V[B]===0&&(s.enableVertexAttribArray(B),V[B]=1),J[B]!==H&&(s.vertexAttribDivisor(B,H),J[B]=H)}function b(){let B=r.newAttributes,H=r.enabledAttributes;for(let U=0,V=H.length;U<V;U++)H[U]!==B[U]&&(s.disableVertexAttribArray(U),H[U]=0)}function E(B,H,U,V,J,ne,q){q===!0?s.vertexAttribIPointer(B,H,U,J,ne):s.vertexAttribPointer(B,H,U,V,J,ne)}function v(B,H,U,V){x();let J=V.attributes,ne=U.getAttributes(),q=H.defaultAttributeValues;for(let ee in ne){let I=ne[ee];if(I.location>=0){let ie=J[ee];if(ie===void 0&&(ee==="instanceMatrix"&&B.instanceMatrix&&(ie=B.instanceMatrix),ee==="instanceColor"&&B.instanceColor&&(ie=B.instanceColor)),ie!==void 0){let me=ie.normalized,ve=ie.itemSize,He=e.get(ie);if(He===void 0)continue;let X=He.buffer,Me=He.type,Ae=He.bytesPerElement,Ue=Me===s.INT||Me===s.UNSIGNED_INT||ie.gpuType===bl;if(ie.isInterleavedBufferAttribute){let pe=ie.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,xt=ie.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let qe=0;qe<I.locationSize;qe++)g(I.location+qe,pe.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let qe=0;qe<I.locationSize;qe++)p(I.location+qe);s.bindBuffer(s.ARRAY_BUFFER,X);for(let qe=0;qe<I.locationSize;qe++)E(I.location+qe,ve/I.locationSize,Me,me,Ne*Ae,(xt+ve/I.locationSize*qe)*Ae,Ue)}else{if(ie.isInstancedBufferAttribute){for(let pe=0;pe<I.locationSize;pe++)g(I.location+pe,ie.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let pe=0;pe<I.locationSize;pe++)p(I.location+pe);s.bindBuffer(s.ARRAY_BUFFER,X);for(let pe=0;pe<I.locationSize;pe++)E(I.location+pe,ve/I.locationSize,Me,me,ve*Ae,ve/I.locationSize*pe*Ae,Ue)}}else if(q!==void 0){let me=q[ee];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(I.location,me);break;case 3:s.vertexAttrib3fv(I.location,me);break;case 4:s.vertexAttrib4fv(I.location,me);break;default:s.vertexAttrib1fv(I.location,me)}}}}b()}function A(){D();for(let B in n){let H=n[B];for(let U in H){let V=H[U];for(let J in V){let ne=V[J];for(let q in ne)h(ne[q].object),delete ne[q];delete V[J]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let H=n[B.id];for(let U in H){let V=H[U];for(let J in V){let ne=V[J];for(let q in ne)h(ne[q].object),delete ne[q];delete V[J]}}delete n[B.id]}function _(B){for(let H in n){let U=n[H];for(let V in U){let J=U[V];if(J[B.id]===void 0)continue;let ne=J[B.id];for(let q in ne)h(ne[q].object),delete ne[q];delete J[B.id]}}}function T(B){for(let H in n){let U=n[H],V=B.isInstancedMesh===!0?B.id:0,J=U[V];if(J!==void 0){for(let ne in J){let q=J[ne];for(let ee in q)h(q[ee].object),delete q[ee];delete J[ne]}delete U[V],Object.keys(U).length===0&&delete n[H]}}}function D(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function Q_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Un&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==vn&&_!==pn&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,maxSamples:A,samples:M}}function tx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new En,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,E=b*4,v=g.clippingState||null;l.value=v,v=h(m,d,E,f);for(let A=0;A!==E;++A)v[A]=t[A];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,v=f;E!==x;++E,v+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Uf=256,nx=3,ix=20,tp=256,np=16,sx=3,rx=new L,ax=new Ve,ns=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=rx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ax));let p=new Tr(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,Ya(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===es?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hc(e,!1,!1),n=Math.log2(e)-nx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=lx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/np);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-sx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ox(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tp}u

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
	`)}function lx(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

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
	`)}function cx(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function hx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Oa||f===Fa)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ja(m.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Oa||f===Fa,x=f===Oi||f===es;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ns(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new ns(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Oa?d.mapping=Oi:f===Fa&&(d.mapping=es),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ux(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Nn("WebGLRenderer: "+n+" extension not supported."),i}}}function dx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let b=x!==null?x.count:p.count-1,E=p.count>=65535?dr:ur,v=new E(Math.ceil(b/3)*6,1),A=v.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,D=0;T<b;T+=3){let C=_[T+0],B=_[T+1],H=_[T+2];A[D++]=C,A[D++]=B,A[D++]=B,A[D++]=H,A[D++]=H,A[D++]=C}}else{g=p.version;for(let _=0,T=0;_<b;_+=3){let D=_+0,C=_+1,B=_+2;A[T++]=D,A[T++]=C,A[T++]=C,A[T++]=B,A[T++]=B,A[T++]=D}}v.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,v)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function fx(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mx(s,e,t){let n=new WeakMap,i=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let v=o.attributes.position.count*E,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*A*4*u),_=new ca(M,v,A,u);_.type=pn,_.needsUpdate=!0;let T=E*4;for(let C=0;C<u;C++){let B=p[C],H=g[C],U=b[C],V=v*A*4*C;for(let J=0;J<B.count;J++){let ne=J*T;f===!0&&(i.fromBufferAttribute(B,J),M[V+ne+0]=i.x,M[V+ne+1]=i.y,M[V+ne+2]=i.z,M[V+ne+3]=0),m===!0&&(i.fromBufferAttribute(H,J),M[V+ne+4]=i.x,M[V+ne+5]=i.y,M[V+ne+6]=i.z,M[V+ne+7]=0),x===!0&&(i.fromBufferAttribute(U,J),M[V+ne+8]=i.x,M[V+ne+9]=i.y,M[V+ne+10]=i.z,M[V+ne+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ce(v,A)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function xx(s,e,t,n,i,r){let a=new wn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,u),f=new ws(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,b=null,E=[],v=!1,A=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(M,_)}},this.setEffects=function(M){E=M,v=E.length>0&&E[0].isRenderPass===!0;let _=a.width,T=a.height;E.length>0&&o===null&&(o=new wn(_,T,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(_,T,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&E.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ci(_,T),r===!0&&(c.format=di,c.type=Is)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<E.length;C++){let B=E[C];B.setSize&&B.setSize(_,T),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,_){if(p||M.toneMapping===hi&&E.length===0)return!1;if(b=_,_!==null){let T=_.width,D=_.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return v===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=g,p=!0;let _=performance.now(),T=(_-A)/1e3;A=_;let D=a,C=o;for(let B=0;B<E.length;B++){let H=E[B];H.enabled!==!1&&(H.render(M,C,D,T),H.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},lt.getTransfer(m)===Tt&&(u.defines.SRGB_TRANSFER="");let B=_x[x];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(b),M.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ip=new Zt,sp=new Ci(1,1),rp=new pa(1),ap=new ca,op=new il,lp=new fa,Of=[],Ff=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function Or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Of[i];if(r===void 0&&(r=new Float32Array(i),Of[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uc(s,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function yx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Jt(t,e)}}function Mx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Jt(t,e)}}function Sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Jt(t,e)}}function bx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;kf.set(n),s.uniformMatrix2fv(this.addr,!1,kf),Jt(t,n)}}function Tx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;zf.set(n),s.uniformMatrix3fv(this.addr,!1,zf),Jt(t,n)}}function Ex(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Bf.set(n),s.uniformMatrix4fv(this.addr,!1,Bf),Jt(t,n)}}function wx(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Jt(t,e)}}function Rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Jt(t,e)}}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Jt(t,e)}}function Px(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Jt(t,e)}}function Lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Jt(t,e)}}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Jt(t,e)}}function dc(s){return s.version===0&&(s.compareFunction=Ih,s.needsUpdate=!0),s}function Nx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dc(sp):r=ip,t.setTexture2D(e||r,i)}function Ux(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||op,i)}function Ox(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dc(rp):r=lp,t.setTextureCube(e||r,i)}function Fx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ap,i)}function Bx(s){switch(s){case 5126:return yx;case 35664:return vx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return wx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Fx}}function zx(s,e){s.uniform1fv(this.addr,e)}function kx(s,e){let t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function Hx(s,e){let t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function Gx(s,e){let t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function Vx(s,e){let t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Wx(s,e){let t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Xx(s,e){let t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function qx(s,e){s.uniform1iv(this.addr,e)}function Yx(s,e){s.uniform2iv(this.addr,e)}function Zx(s,e){s.uniform3iv(this.addr,e)}function Kx(s,e){s.uniform4iv(this.addr,e)}function Jx(s,e){s.uniform1uiv(this.addr,e)}function $x(s,e){s.uniform2uiv(this.addr,e)}function jx(s,e){s.uniform3uiv(this.addr,e)}function Qx(s,e){s.uniform4uiv(this.addr,e)}function ey(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dc(sp):a=ip;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function ty(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||op,r[a])}function ny(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dc(rp):a=lp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function iy(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ap,r[a])}function sy(s){switch(s){case 5126:return zx;case 35664:return kx;case 35665:return Hx;case 35666:return Gx;case 35674:return Vx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return $x;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}},qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}},Yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Hf(s,e){s.seq.push(e),s.map[e.id]=e}function ry(s,e,t){let n=s.name,i=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hf(t,c===void 0?new Xh(o,s,e):new qh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Yh(o),Hf(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ry(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Gf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ay=37297,oy=0;function ly(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vf=new rt;function cy(s){lt._getMatrix(Vf,lt.workingColorSpace,s);let e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case oa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ly(s.getShaderSource(e),o)}else return r}function hy(s,e){let t=cy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uy={[mh]:"Linear",[gh]:"Reinhard",[_h]:"Cineon",[Ps]:"ACESFilmic",[yh]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function dy(s,e){let t=uy[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new L;function fy(){lt.getLuminanceCoefficients(lc);let s=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function my(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ka(s){return s!==""}function Xf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(s){return s.replace(_y,xy)}function xy(s,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zh(t)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(s){return s.replace(yy,vy)}function vy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var My={[Ua]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Sy(s){return My[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var by={[es]:"ENVMAP_MODE_REFRACTION"};function Ty(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":by[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function wy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[s.combine]||"ENVMAP_BLENDING_NONE"}function Ay(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ty(t),u=wy(t),d=py(t),f=my(r),m=i.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ka).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(x=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ot.tonemapping_pars_fragment:"",t.toneMapping!==hi?dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,hy("linearToOutputTexel",t.outputColorSpace),fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Zh(a),a=Xf(a,t),a=qf(a,t),o=Zh(o),o=Xf(o,t),o=qf(o,t),a=Yf(a),o=Yf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=g+x+a,E=g+p+o,v=Gf(i,i.VERTEX_SHADER,b),A=Gf(i,i.FRAGMENT_SHADER,E);i.attachShader(m,v),i.attachShader(m,A),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function M(C){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(m)||"",H=i.getShaderInfoLog(v)||"",U=i.getShaderInfoLog(A)||"",V=B.trim(),J=H.trim(),ne=U.trim(),q=!0,ee=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,A);else{let I=Wf(i,v,"vertex"),ie=Wf(i,A,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+I+`
`+ie)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(J===""||ne==="")&&(ee=!1);ee&&(C.diagnostics={runnable:q,programLog:V,vertexShader:{log:J,prefix:x},fragmentShader:{log:ne,prefix:p}})}i.deleteShader(v),i.deleteShader(A),_=new Dr(i,m),T=gy(i,m)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,ay)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=A,this}var Ry=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jh(e),t.set(e,n)),n}},Jh=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Cy(s){return s===ts||s===Va||s===Wa}function Py(s,e,t,n,i,r){let a=new ha,o=new Kh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,D,C,B,H){let U=C.fog,V=B.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||J,ne),ee=d[_.type],I=n.precision;_.precision!==null&&(I=n.getMaxPrecision(_.precision),I!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));let ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=ie!==void 0?ie.length:0,ve=0;V.morphAttributes.position!==void 0&&(ve=1),V.morphAttributes.normal!==void 0&&(ve=2),V.morphAttributes.color!==void 0&&(ve=3);let He,X,Me,Ae;if(ee){let xe=pi[ee];He=xe.vertexShader,X=xe.fragmentShader}else{He=_.vertexShader,X=_.fragmentShader;let xe=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,xe,st),Me=xe.id,Ae=st.id}let Ue=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,xt=B.isBatchedMesh===!0,qe=!!_.map,it=!!_.matcap,ht=!!q,oe=ht&&q.isPMREMTexture===!0,ge=!!_.aoMap,de=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Te=!!_.displacementMap,ae=!!_.emissiveMap,Ce=!!_.metalnessMap,$e=!!_.roughnessMap,ut=_.anisotropy>0,N=_.clearcoat>0,St=_.diffuseRoughness>0,tt=_.dispersion>0,je=_.retroreflectivity>0,fe=_.iridescence>0,yt=_.sheen>0,We=_.transmission>0,ze=ut&&!!_.anisotropyMap,w=N&&!!_.clearcoatMap,y=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,ue=St&&!!_.diffuseRoughnessMap,se=fe&&!!_.iridescenceMap,_e=fe&&!!_.iridescenceThicknessMap,z=yt&&!!_.sheenColorMap,P=yt&&!!_.sheenRoughnessMap,O=!!_.specularMap,j=!!_.specularColorMap,te=!!_.specularIntensityMap,R=We&&!!_.transmissionMap,G=We&&!!_.thicknessMap,Y=!!_.gradientMap,Q=!!_.alphaMap,le=_.alphaTest>0,re=!!_.alphaHash,Pe=!!_.extensions,he=hi;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(he=s.toneMapping);let Ze=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ie={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:X,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:xt,batchingColor:xt&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:it,envMap:ht,envMapMode:ht&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ze.length-1:null,envMapSize:oe?Ze[0].width:null,aoMap:ge,lightMap:de,bumpMap:Re,normalMap:ye,displacementMap:Te,emissiveMap:ae,normalMapObjectSpace:ye&&_.normalMapType===df,normalMapTangentSpace:ye&&_.normalMapType===qa,packedNormalMap:ye&&_.normalMapType===qa&&Cy(_.normalMap.format),metalnessMap:Ce,roughnessMap:$e,anisotropy:ut,anisotropyMap:ze,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:St,diffuseRoughnessMap:ue,dispersion:tt,retroreflection:je,iridescence:fe,iridescenceMap:se,iridescenceThicknessMap:_e,sheen:yt,sheenColorMap:z,sheenRoughnessMap:P,specularMap:O,specularColorMap:j,specularIntensityMap:te,transmission:We,transmissionMap:R,thicknessMap:G,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:le,alphaHash:re,combine:_.combine,mapUv:qe&&f(_.map.channel),aoMapUv:ge&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:Re&&f(_.bumpMap.channel),normalMapUv:ye&&f(_.normalMap.channel),displacementMapUv:Te&&f(_.displacementMap.channel),emissiveMapUv:ae&&f(_.emissiveMap.channel),metalnessMapUv:Ce&&f(_.metalnessMap.channel),roughnessMapUv:$e&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:z&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:P&&f(_.sheenRoughnessMap.channel),specularMapUv:O&&f(_.specularMap.channel),specularColorMapUv:j&&f(_.specularColorMap.channel),specularIntensityMapUv:te&&f(_.specularIntensityMap.channel),transmissionMapUv:R&&f(_.transmissionMap.channel),thicknessMapUv:G&&f(_.thicknessMap.channel),alphaMapUv:Q&&f(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ye||ut),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(qe||Q),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ve,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let T=d[_.type],D;if(T){let C=pi[T];D=Cf.clone(C.uniforms)}else D=_.uniforms;return D}function E(_,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new Ay(s,T,_,i),c.push(D),h.set(T,D)),D}function v(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:E,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:M}}function Iy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ly(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=g),e++,b}function l(d,f,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);let E=o(d,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):t.push(E)}function c(d,f,m,x,p,g){let b=o(d,f,m,x,p,g);m.transmission>0?n.unshift(b):m.transparent===!0?i.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Ly),n.length>1&&n.sort(f||Kf),i.length>1&&i.sort(f||Kf)}function u(){for(let d=e,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Dy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Jf,s.set(n,[a])):i>=r.length?(a=new Jf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ny(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Uy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Oy=0;function Fy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function By(s){let e=new Ny,t=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new et,a=new et;function o(c){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,g=0,b=0,E=0,v=0,A=0,M=0,_=0,T=0,D=0;c.sort(Fy);for(let B=0,H=c.length;B<H;B++){let U=c[B],V=U.color,J=U.intensity,ne=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ts?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=V.r*J,u+=V.g*J,d+=V.b*J;else if(U.isSunLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let I=U.shadow,ie=t.get(U);ie.shadowIntensity=I.intensity,ie.shadowBias=I.bias,ie.shadowNormalBias=I.normalBias,ie.shadowRadius=I.radius,ie.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=q;let me=I.getViewportCount();for(let ve=0;ve<me;ve++)n.sunShadowMatrix[x+ve]=I.getMatrix(ve),n.sunShadowCascade[x+ve]=I._cascadeData[ve];x+=me,m++}n.sun[f]=ee,f++}else if(U.isDirectionalLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let I=U.shadow,ie=t.get(U);ie.shadowIntensity=I.intensity,ie.shadowBias=I.bias,ie.shadowNormalBias=I.normalBias,ie.shadowRadius=I.radius,ie.shadowMapSize=I.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=U.shadow.matrix,A++}n.directional[p]=ee,p++}else if(U.isSpotLight){let ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(V).multiplyScalar(J),ee.distance=ne,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,n.spot[b]=ee;let I=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,I.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[b]=I.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=I.intensity,ie.shadowBias=I.bias,ie.shadowNormalBias=I.normalBias,ie.shadowRadius=I.radius,ie.shadowMapSize=I.mapSize,n.spotShadow[b]=ie,n.spotShadowMap[b]=q,_++}b++}else if(U.isRectAreaLight){let ee=e.get(U);ee.color.copy(V).multiplyScalar(J),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=ee,E++}else if(U.isPointLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let I=U.shadow,ie=t.get(U);ie.shadowIntensity=I.intensity,ie.shadowBias=I.bias,ie.shadowNormalBias=I.normalBias,ie.shadowRadius=I.radius,ie.shadowMapSize=I.mapSize,ie.shadowCameraNear=I.camera.near,ie.shadowCameraFar=I.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=ee,g++}else if(U.isHemisphereLight){let ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(J),ee.groundColor.copy(U.groundColor).multiplyScalar(J),n.hemi[v]=ee,v++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==E||C.hemiLength!==v||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=b,C.rectAreaLength=E,C.hemiLength=v,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=T,n.version=Oy++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let v=c[b];if(v.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),d++}else if(v.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function $f(s){let e=new By(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new $f(s),e.set(i,[o])):r>=a.length?(o=new $f(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`,Gy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Vy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jf=new et,Za=new L,Vh=new L;function Wy(s,e,t){let n=new Zi,i=new ce,r=new ce,a=new _t,o=new ul,l=new dl,c={},h=t.maxTextureSize,u={[ci]:nn,[nn]:ci,[yn]:yn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ky,fragmentShader:Hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let g=this.type;this.render=function(M,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===wr&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),H=s.state;H.setBlending(As),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=M.length;V<J;V++){let ne=M[V],q=ne.shadow;if(q===void 0){Xe("WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ee=q.getFrameExtents();i.multiply(ee),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,q.mapSize.y=r.y));let I=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=I,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ar){if(ne.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new wn(i.x,i.y,{format:ts,type:qn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),q.map.texture.name=ne.name+".shadowMap",q.map.depthTexture=new Ci(i.x,i.y,pn),q.map.depthTexture.name=ne.name+".shadowMapDepth",q.map.depthTexture.format=ei,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ct,q.map.depthTexture.magFilter=Ct}else ne.isPointLight?(q.map=new Ja(i.x),q.map.depthTexture=new pa(i.x,Xn)):(q.map=new wn(i.x,i.y),q.map.depthTexture=new Ci(i.x,i.y,Xn)),q.map.depthTexture.name=ne.name+".shadowMap",q.map.depthTexture.format=ei,this.type===Ua?(q.map.depthTexture.compareFunction=I?Ph:Ch,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ct,q.map.depthTexture.magFilter=Ct);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let ie=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ne.isPointLight!==!0&&q.updateMatrices(ne,T);let me=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let ve=0;ve<ie;ve++){let He=q.getCamera(ve);if(ne.isPointLight){let X=q.camera,Me=q.matrix,Ae=ne.distance||X.far;Ae!==X.far&&(X.far=Ae,X.updateProjectionMatrix()),Za.setFromMatrixPosition(ne.matrixWorld),X.position.copy(Za),Vh.copy(X.position),Vh.add(Gy[ve]),X.up.copy(Vy[ve]),X.lookAt(Vh),X.updateMatrixWorld(),Me.makeTranslation(-Za.x,-Za.y,-Za.z),jf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),q._frustum.setFromProjectionMatrix(jf,X.coordinateSystem,X.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,ve),s.clear();else{ve===0&&(s.setRenderTarget(q.map),s.clear());let X=q.getViewport(ve);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),H.viewport(a)}n=q.getFrustum(ve),v(_,T,He,ne,me,this.type)}q.isPointLightShadow!==!0&&this.type===Ar&&b(q,T),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,C,B)};function b(M,_){let T=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(i.x,i.y,{format:ts,type:qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(_,null,T,f,x,null)}function E(M,_,T,D){let C=null,B=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=T.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=C.uuid,U=_.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let J=V[U];J===void 0&&(J=C.clone(),V[U]=J,_.addEventListener("dispose",A)),C=J}if(C.visible=_.visible,C.wireframe=_.wireframe,D===Ar?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=s.properties.get(C);H.light=T}return C}function v(M,_,T,D,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let V=e.update(M),J=M.material;if(Array.isArray(J)){let ne=V.groups;for(let q=0,ee=ne.length;q<ee;q++){let I=ne[q],ie=J[I.materialIndex];if(ie&&ie.visible){let me=E(M,ie,D,B);M.onBeforeShadow(s,M,_,T,V,me,I),s.renderBufferDirect(T,null,V,me,M,I),M.onAfterShadow(s,M,_,T,V,me,I)}}}else if(J.visible){let ne=E(M,J,D,B);M.onBeforeShadow(s,M,_,T,V,ne,null),s.renderBufferDirect(T,null,V,ne,M,null),M.onAfterShadow(s,M,_,T,V,ne,null)}}let U=M.children;for(let V=0,J=U.length;V<J;V++)v(U[V],_,T,D,C,B)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let D=c[T],C=M.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Xy(s,e){function t(){let R=!1,G=new _t,Y=null,Q=new _t(0,0,0,0);return{setMask:function(le){Y!==le&&!R&&(s.colorMask(le,le,le,le),Y=le)},setLocked:function(le){R=le},setClear:function(le,re,Pe,he,Ze){Ze===!0&&(le*=he,re*=he,Pe*=he),G.set(le,re,Pe,he),Q.equals(G)===!1&&(s.clearColor(le,re,Pe,he),Q.copy(G))},reset:function(){R=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let R=!1,G=!1,Y=null,Q=null,le=null;return{setReversed:function(re){if(G!==re){let Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),G=re;let he=le;le=null,this.setClear(he)}},getReversed:function(){return G},setTest:function(re){re?pe(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(re){Y!==re&&!R&&(s.depthMask(re),Y=re)},setFunc:function(re){if(G&&(re=Sf[re]),Q!==re){switch(re){case Zo:s.depthFunc(s.NEVER);break;case Ko:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case sr:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case jo:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case el:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=re}},setLocked:function(re){R=re},setClear:function(re){le!==re&&(le=re,G&&(re=1-re),s.clearDepth(re))},reset:function(){R=!1,Y=null,Q=null,le=null,G=!1}}}function i(){let R=!1,G=null,Y=null,Q=null,le=null,re=null,Pe=null,he=null,Ze=null;return{setTest:function(Ie){R||(Ie?pe(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Ie){G!==Ie&&!R&&(s.stencilMask(Ie),G=Ie)},setFunc:function(Ie,xe,st){(Y!==Ie||Q!==xe||le!==st)&&(s.stencilFunc(Ie,xe,st),Y=Ie,Q=xe,le=st)},setOp:function(Ie,xe,st){(re!==Ie||Pe!==xe||he!==st)&&(s.stencilOp(Ie,xe,st),re=Ie,Pe=xe,he=st)},setLocked:function(Ie){R=Ie},setClear:function(Ie){Ze!==Ie&&(s.clearStencil(Ie),Ze=Ie)},reset:function(){R=!1,G=null,Y=null,Q=null,le=null,re=null,Pe=null,he=null,Ze=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,E=null,v=null,A=null,M=null,_=null,T=new Ve(0,0,0),D=0,C=!1,B=null,H=null,U=null,V=null,J=null,ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=ee>=1):I.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=ee>=2);let ie=null,me={},ve=s.getParameter(s.SCISSOR_BOX),He=s.getParameter(s.VIEWPORT),X=new _t().fromArray(ve),Me=new _t().fromArray(He);function Ae(R,G,Y,Q){let le=new Uint8Array(4),re=s.createTexture();s.bindTexture(R,re),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<Y;Pe++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(G,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(G+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return re}let Ue={};Ue[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(sr),ye(!1),Te(hh),pe(s.CULL_FACE),de(As);function pe(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function Ne(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function xt(R,G){return R===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===G&&d[s.READ_FRAMEBUFFER]===G?!1:(s.bindFramebuffer(s.FRAMEBUFFER,G),d[s.DRAW_FRAMEBUFFER]=G,d[s.READ_FRAMEBUFFER]=G,!0):d[R]===G?!1:(s.bindFramebuffer(R,G),d[R]=G,!0)}function qe(R){return R===s.FRAMEBUFFER&&(R=s.DRAW_FRAMEBUFFER),d[R]||null}function it(R,G){let Y=m,Q=!1;if(R){Y=f.get(G),Y===void 0&&(Y=[],f.set(G,Y));let le=R.textures;if(Y.length!==le.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Pe=le.length;re<Pe;re++)Y[re]=s.COLOR_ATTACHMENT0+re;Y.length=le.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function ht(R){return x!==R?(s.useProgram(R),x=R,!0):!1}let oe={[Cs]:s.FUNC_ADD,[Vd]:s.FUNC_SUBTRACT,[Wd]:s.FUNC_REVERSE_SUBTRACT};oe[Xd]=s.MIN,oe[qd]=s.MAX;let ge={[Yd]:s.ZERO,[Zd]:s.ONE,[Kd]:s.SRC_COLOR,[fh]:s.SRC_ALPHA,[tf]:s.SRC_ALPHA_SATURATE,[Qd]:s.DST_COLOR,[$d]:s.DST_ALPHA,[Jd]:s.ONE_MINUS_SRC_COLOR,[ph]:s.ONE_MINUS_SRC_ALPHA,[ef]:s.ONE_MINUS_DST_COLOR,[jd]:s.ONE_MINUS_DST_ALPHA,[nf]:s.CONSTANT_COLOR,[sf]:s.ONE_MINUS_CONSTANT_COLOR,[rf]:s.CONSTANT_ALPHA,[af]:s.ONE_MINUS_CONSTANT_ALPHA};function de(R,G,Y,Q,le,re,Pe,he,Ze,Ie){if(R===As){p===!0&&(Ne(s.BLEND),p=!1);return}if(p===!1&&(pe(s.BLEND),p=!0),R!==Gd){if(R!==g||Ie!==C){if((b!==Cs||A!==Cs)&&(s.blendEquation(s.FUNC_ADD),b=Cs,A=Cs),Ie)switch(R){case Rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",R);break}else switch(R){case Rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",R);break}E=null,v=null,M=null,_=null,T.set(0,0,0),D=0,g=R,C=Ie}return}le=le||G,re=re||Y,Pe=Pe||Q,(G!==b||le!==A)&&(s.blendEquationSeparate(oe[G],oe[le]),b=G,A=le),(Y!==E||Q!==v||re!==M||Pe!==_)&&(s.blendFuncSeparate(ge[Y],ge[Q],ge[re],ge[Pe]),E=Y,v=Q,M=re,_=Pe),(he.equals(T)===!1||Ze!==D)&&(s.blendColor(he.r,he.g,he.b,Ze),T.copy(he),D=Ze),g=R,C=!1}function Re(R,G){R.side===yn?Ne(s.CULL_FACE):pe(s.CULL_FACE);let Y=R.side===nn;G&&(Y=!Y),ye(Y),R.blending===Rr&&R.transparent===!1?de(As):de(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let Q=R.stencilWrite;o.setTest(Q),Q&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ce(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(R){B!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),B=R)}function Te(R){R!==kd?(pe(s.CULL_FACE),R!==H&&(R===hh?s.cullFace(s.BACK):R===Hd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),H=R}function ae(R){R!==U&&(q&&s.lineWidth(R),U=R)}function Ce(R,G,Y){R?(pe(s.POLYGON_OFFSET_FILL),(V!==G||J!==Y)&&(V=G,J=Y,a.getReversed()&&(G=-G,Y=-Y),s.polygonOffset(G,Y))):Ne(s.POLYGON_OFFSET_FILL)}function $e(R){R?pe(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function ut(R){R===void 0&&(R=s.TEXTURE0+ne-1),ie!==R&&(s.activeTexture(R),ie=R)}function N(R,G,Y){Y===void 0&&(ie===null?Y=s.TEXTURE0+ne-1:Y=ie);let Q=me[Y];Q===void 0&&(Q={type:void 0,texture:void 0},me[Y]=Q),(Q.type!==R||Q.texture!==G)&&(ie!==Y&&(s.activeTexture(Y),ie=Y),s.bindTexture(R,G||Ue[R]),Q.type=R,Q.texture=G)}function St(){let R=me[ie];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function je(){try{s.compressedTexImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function fe(){try{s.texSubImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function yt(){try{s.texSubImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function We(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function w(){try{s.texStorage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function y(){try{s.texStorage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function k(){try{s.texImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function ue(){try{s.texImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function se(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function _e(R,G){u[R]!==G&&(s.pixelStorei(R,G),u[R]=G)}function z(R){X.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),X.copy(R))}function P(R){Me.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),Me.copy(R))}function O(R,G){let Y=c.get(G);Y===void 0&&(Y=new WeakMap,c.set(G,Y));let Q=Y.get(R);Q===void 0&&(Q=s.getUniformBlockIndex(G,R.name),s.uniformBlockBinding(G,Q,Q),Y.set(R,Q))}function j(R,G,Y){let le=c.get(G).get(R);l[le]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,le,Y),l[le]=Y)}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,me={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,E=null,v=null,A=null,M=null,_=null,T=new Ve(0,0,0),D=0,C=!1,B=null,H=null,U=null,V=null,J=null,X.set(0,0,s.canvas.width,s.canvas.height),Me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:xt,getBoundFramebuffer:qe,drawBuffers:it,useProgram:ht,setBlending:de,setMaterial:Re,setFlipSided:ye,setCullFace:Te,setLineWidth:ae,setPolygonOffset:Ce,setScissorTest:$e,activeTexture:ut,bindTexture:N,unbindTexture:St,compressedTexImage2D:tt,compressedTexImage3D:je,texImage2D:k,texImage3D:ue,pixelStorei:_e,getParameter:se,updateUBOMapping:O,uniformBlockBinding:j,texStorage2D:w,texStorage3D:y,texSubImage2D:fe,texSubImage3D:yt,compressedTexSubImage2D:We,compressedTexSubImage3D:ze,scissor:z,viewport:P,reset:te}}function qy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(w=>m.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return p?new OffscreenCanvas(w,y):or("canvas")}function b(w,y,k){let ue=1,se=ze(w);if((se.width>k||se.height>k)&&(ue=k/Math.max(se.width,se.height)),ue<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let _e=Math.floor(ue*se.width),z=Math.floor(ue*se.height);d===void 0&&(d=g(_e,z));let P=y?g(_e,z):d;return P.width=_e,P.height=z,P.getContext("2d").drawImage(w,0,0,_e,z),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+_e+"x"+z+")."),P}else return"data"in w&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function E(w){return w.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function v(w){s.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(w,y,k,ue,se,_e=!1){if(w!==null){if(s[w]!==void 0)return s[w];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let z;ue&&(z=e.get("EXT_texture_norm16"),z||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=y;if(y===s.RED&&(k===s.FLOAT&&(P=s.R32F),k===s.HALF_FLOAT&&(P=s.R16F),k===s.UNSIGNED_BYTE&&(P=s.R8),k===s.UNSIGNED_SHORT&&z&&(P=z.R16_EXT),k===s.SHORT&&z&&(P=z.R16_SNORM_EXT)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(P=s.R8UI),k===s.UNSIGNED_SHORT&&(P=s.R16UI),k===s.UNSIGNED_INT&&(P=s.R32UI),k===s.BYTE&&(P=s.R8I),k===s.SHORT&&(P=s.R16I),k===s.INT&&(P=s.R32I)),y===s.RG&&(k===s.FLOAT&&(P=s.RG32F),k===s.HALF_FLOAT&&(P=s.RG16F),k===s.UNSIGNED_BYTE&&(P=s.RG8),k===s.UNSIGNED_SHORT&&z&&(P=z.RG16_EXT),k===s.SHORT&&z&&(P=z.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(P=s.RG8UI),k===s.UNSIGNED_SHORT&&(P=s.RG16UI),k===s.UNSIGNED_INT&&(P=s.RG32UI),k===s.BYTE&&(P=s.RG8I),k===s.SHORT&&(P=s.RG16I),k===s.INT&&(P=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(P=s.RGB8UI),k===s.UNSIGNED_SHORT&&(P=s.RGB16UI),k===s.UNSIGNED_INT&&(P=s.RGB32UI),k===s.BYTE&&(P=s.RGB8I),k===s.SHORT&&(P=s.RGB16I),k===s.INT&&(P=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(P=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(P=s.RGBA16UI),k===s.UNSIGNED_INT&&(P=s.RGBA32UI),k===s.BYTE&&(P=s.RGBA8I),k===s.SHORT&&(P=s.RGBA16I),k===s.INT&&(P=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_SHORT&&z&&(P=z.RGB16_EXT),k===s.SHORT&&z&&(P=z.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(P=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(P=s.R11F_G11F_B10F)),y===s.RGBA){let O=_e?oa:lt.getTransfer(se);k===s.FLOAT&&(P=s.RGBA32F),k===s.HALF_FLOAT&&(P=s.RGBA16F),k===s.UNSIGNED_BYTE&&(P=O===Tt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&z&&(P=z.RGBA16_EXT),k===s.SHORT&&z&&(P=z.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(P=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(P=s.RGB5_A1)}return(P===s.R16F||P===s.R32F||P===s.RG16F||P===s.RG32F||P===s.RGBA16F||P===s.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function _(w,y){let k;return w?y===null||y===Xn||y===Is?k=s.DEPTH24_STENCIL8:y===pn?k=s.DEPTH32F_STENCIL8:y===Pr&&(k=s.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xn||y===Is?k=s.DEPTH_COMPONENT24:y===pn?k=s.DEPTH_COMPONENT32F:y===Pr&&(k=s.DEPTH_COMPONENT16),k}function T(w,y){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ct&&w.minFilter!==Yt?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function D(w){let y=new WeakRef(w);n.get(w).__ref=y,m.add(y),x.register(w,y,y)}function C(w){let y=n.get(w).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function B(w){U(w.target)}function H(w){V(w.target)}function U(w){w.removeEventListener("dispose",B),C(w),ne(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function V(w){w.removeEventListener("dispose",H),C(w),ee(w)}function J(){for(let w of m){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):U(y))}m.clear(),u.clear()}function ne(w){let y=n.get(w);if(y.__webglInit===void 0)return;let k=w.source,ue=f.get(k);if(ue){let se=ue[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&q(w),Object.keys(ue).length===0&&f.delete(k)}n.remove(w)}function q(w){let y=n.get(w);s.deleteTexture(y.__webglTexture);let k=w.source,ue=f.get(k);delete ue[y.__cacheKey],a.memory.textures--}function ee(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&U(k),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let _e=0;_e<y.__webglFramebuffer[se].length;_e++)s.deleteFramebuffer(y.__webglFramebuffer[se][_e]);else s.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)s.deleteFramebuffer(y.__webglFramebuffer[se]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ue=w.textures;for(let se=0,_e=ue.length;se<_e;se++){let z=n.get(ue[se]);z.__webglTexture&&(s.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(ue[se])}n.remove(w)}let I=0;function ie(){I=0}function me(){return I}function ve(w){I=w}function He(){let w=I;return w>=i.maxTextures&&Xe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),I+=1,w}function X(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Me(w,y){let k=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let ue=w.image;if(ue===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(k,w,y);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function Ae(w,y){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){de(k,w,y);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function Ue(w,y){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){de(k,w,y);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function pe(w,y){let k=n.get(w);if(w.version>0&&k.__version!==w.version){Re(k,w,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}let Ne={[Qn]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[rr]:s.MIRRORED_REPEAT},xt={[Ct]:s.NEAREST,[Cr]:s.NEAREST_MIPMAP_NEAREST,[Ba]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[Sl]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},qe={[pf]:s.NEVER,[Ih]:s.ALWAYS,[mf]:s.LESS,[Ch]:s.LEQUAL,[gf]:s.EQUAL,[Ph]:s.GEQUAL,[_f]:s.GREATER,[xf]:s.NOTEQUAL};function it(w,y){let k=y.magFilter,ue=y.minFilter;if(y.type===pn&&y.format!==ei&&y.format!==di&&e.has("OES_texture_float_linear")===!1&&((k!==Ct||ue!==Ct&&ue!==Cr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ct,ue=ue!==Ct&&ue!==Yt&&y.mipmaps.length>0?Cr:Ct),s.texParameteri(w,s.TEXTURE_WRAP_S,Ne[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,Ne[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,Ne[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,xt[k]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,xt[ue]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,qe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ct||y.minFilter!==Ba&&y.minFilter!==ui||y.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ht(w,y){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",B),D(y));let ue=y.source,se=f.get(ue);se===void 0&&(se={},f.set(ue,se));let _e=X(y);if(_e!==w.__cacheKey){se[_e]===void 0&&(se[_e]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),se[_e].usedTimes++;let z=se[w.__cacheKey];z!==void 0&&(se[w.__cacheKey].usedTimes--,z.usedTimes===0&&q(y)),w.__cacheKey=_e,w.__webglTexture=se[_e].texture}return k}function oe(w,y,k){return Math.floor(Math.floor(w/k)/y)}function ge(w,y,k,ue){let _e=w.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,ue,y.data);else{_e.sort((te,R)=>te.start-R.start);let z=0;for(let te=1;te<_e.length;te++){let R=_e[z],G=_e[te],Y=R.start+R.count,Q=oe(G.start,y.width,4),le=oe(R.start,y.width,4);G.start<=Y+1&&Q===le&&oe(G.start+G.count-1,y.width,4)===Q?R.count=Math.max(R.count,G.start+G.count-R.start):(++z,_e[z]=G)}_e.length=z+1;let P=t.getParameter(s.UNPACK_ROW_LENGTH),O=t.getParameter(s.UNPACK_SKIP_PIXELS),j=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let te=0,R=_e.length;te<R;te++){let G=_e[te],Y=Math.floor(G.start/4),Q=Math.ceil(G.count/4),le=Y%y.width,re=Math.floor(Y/y.width),Pe=Q,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,re),t.texSubImage2D(s.TEXTURE_2D,0,le,re,Pe,he,k,ue,y.data)}w.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,P),t.pixelStorei(s.UNPACK_SKIP_PIXELS,O),t.pixelStorei(s.UNPACK_SKIP_ROWS,j)}}function de(w,y,k){let ue=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ue=s.TEXTURE_3D);let se=ht(w,y),_e=y.source;t.bindTexture(ue,w.__webglTexture,s.TEXTURE0+k);let z=n.get(_e);if(_e.version!==z.__version||se===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=lt.getPrimaries(lt.workingColorSpace),Ze=y.colorSpace===Fi?null:lt.getPrimaries(y.colorSpace),Ie=y.colorSpace===Fi||he===Ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let O=b(y.image,!1,i.maxTextureSize);O=We(y,O);let j=r.convert(y.format,y.colorSpace),te=r.convert(y.type),R=M(y.internalFormat,j,te,y.normalized,y.colorSpace,y.isVideoTexture);it(ue,y);let G,Y=y.mipmaps,Q=y.isVideoTexture!==!0,le=z.__version===void 0||se===!0,re=_e.dataReady,Pe=T(y,O);if(y.isDepthTexture)R=_(y.format===di,y.type),le&&(Q?t.texStorage2D(s.TEXTURE_2D,1,R,O.width,O.height):t.texImage2D(s.TEXTURE_2D,0,R,O.width,O.height,0,j,te,null));else if(y.isDataTexture)if(Y.length>0){Q&&le&&t.texStorage2D(s.TEXTURE_2D,Pe,R,Y[0].width,Y[0].height);for(let he=0,Ze=Y.length;he<Ze;he++)G=Y[he],Q?re&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,G.width,G.height,j,te,G.data):t.texImage2D(s.TEXTURE_2D,he,R,G.width,G.height,0,j,te,G.data);y.generateMipmaps=!1}else Q?(le&&t.texStorage2D(s.TEXTURE_2D,Pe,R,O.width,O.height),re&&ge(y,O,j,te)):t.texImage2D(s.TEXTURE_2D,0,R,O.width,O.height,0,j,te,O.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Q&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,R,Y[0].width,Y[0].height,O.depth);for(let he=0,Ze=Y.length;he<Ze;he++)if(G=Y[he],y.format!==Un)if(j!==null)if(Q){if(re)if(y.layerUpdates.size>0){let Ie=Hh(G.width,G.height,y.format,y.type);for(let xe of y.layerUpdates){let st=G.data.subarray(xe*Ie/G.data.BYTES_PER_ELEMENT,(xe+1)*Ie/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,xe,G.width,G.height,1,j,st)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,G.width,G.height,O.depth,j,G.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,R,G.width,G.height,O.depth,0,G.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,G.width,G.height,O.depth,j,te,G.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,R,G.width,G.height,O.depth,0,j,te,G.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Q&&le&&t.texStorage2D(s.TEXTURE_2D,Pe,R,Y[0].width,Y[0].height);for(let he=0,Ze=Y.length;he<Ze;he++)G=Y[he],y.format!==Un?j!==null?Q?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,G.width,G.height,j,G.data):t.compressedTexImage2D(s.TEXTURE_2D,he,R,G.width,G.height,0,G.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?re&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,G.width,G.height,j,te,G.data):t.texImage2D(s.TEXTURE_2D,he,R,G.width,G.height,0,j,te,G.data)}else if(y.isDataArrayTexture)if(Q){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,R,O.width,O.height,O.depth),re)if(y.layerUpdates.size>0){let he=Hh(O.width,O.height,y.format,y.type);for(let Ze of y.layerUpdates){let Ie=O.data.subarray(Ze*he/O.data.BYTES_PER_ELEMENT,(Ze+1)*he/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ze,O.width,O.height,1,j,te,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,j,te,O.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,R,O.width,O.height,O.depth,0,j,te,O.data);else if(y.isData3DTexture)Q?(le&&t.texStorage3D(s.TEXTURE_3D,Pe,R,O.width,O.height,O.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,j,te,O.data)):t.texImage3D(s.TEXTURE_3D,0,R,O.width,O.height,O.depth,0,j,te,O.data);else if(y.isFramebufferTexture){if(le)if(Q)t.texStorage2D(s.TEXTURE_2D,Pe,R,O.width,O.height);else{let he=O.width,Ze=O.height;for(let Ie=0;Ie<Pe;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,R,he,Ze,0,j,te,null),he>>=1,Ze>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let he=s.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==he){he.appendChild(O),u.add(y),he.onpaint=st=>{let At=st.changedElements;for(let ke of u)At.includes(ke.image)&&(ke.needsUpdate=!0)},he.requestPaint();return}let Ze;try{Ze=he.getElementImageDefaultSize(O)}catch(st){if(st.name!=="InvalidStateError")throw st;he.requestPaint();return}let Ie=Math.ceil(Ze.width),xe=Math.ceil(Ze.height);if(Ie===0||xe===0)return;(le||w.__width!==Ie||w.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ie,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),w.__width=Ie,w.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,O,{width:Ie,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Y.length>0){if(Q&&le){let he=ze(Y[0]);t.texStorage2D(s.TEXTURE_2D,Pe,R,he.width,he.height)}for(let he=0,Ze=Y.length;he<Ze;he++)G=Y[he],Q?re&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,j,te,G):t.texImage2D(s.TEXTURE_2D,he,R,j,te,G);y.generateMipmaps=!1}else if(Q){if(le){let he=ze(O);t.texStorage2D(s.TEXTURE_2D,Pe,R,he.width,he.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,j,te,O)}else t.texImage2D(s.TEXTURE_2D,0,R,j,te,O);E(y)&&y.mipmapsAutoUpdate===!0&&v(ue),z.__version=_e.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Re(w,y,k){if(y.image.length!==6)return;let ue=ht(w,y),se=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+k);let _e=n.get(se);if(se.version!==_e.__version||ue===!0){t.activeTexture(s.TEXTURE0+k);let z=lt.getPrimaries(lt.workingColorSpace),P=y.colorSpace===Fi?null:lt.getPrimaries(y.colorSpace),O=y.colorSpace===Fi||z===P?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let j=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,R=[];for(let xe=0;xe<6;xe++)!j&&!te?R[xe]=b(y.image[xe],!0,i.maxCubemapSize):R[xe]=te?y.image[xe].image:y.image[xe],R[xe]=We(y,R[xe]);let G=R[0],Y=r.convert(y.format,y.colorSpace),Q=r.convert(y.type),le=M(y.internalFormat,Y,Q,y.normalized,y.colorSpace),re=y.isVideoTexture!==!0,Pe=_e.__version===void 0||ue===!0,he=se.dataReady,Ze=T(y,G);it(s.TEXTURE_CUBE_MAP,y);let Ie;if(y.isDepthTexture){if(le=_(y.format===di,y.type),Pe)if(re)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,G.width,G.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,G.width,G.height,0,Y,Q,null)}else if(j){re&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,le,G.width,G.height);for(let xe=0;xe<6;xe++){Ie=R[xe].mipmaps;for(let st=0;st<Ie.length;st++){let At=Ie[st];y.format!==Un?Y!==null?re?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,At.width,At.height,Y,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,le,At.width,At.height,0,At.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,At.width,At.height,Y,Q,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,le,At.width,At.height,0,Y,Q,At.data)}}}else{if(Ie=y.mipmaps,re&&Pe){Ie.length>0&&Ze++;let xe=ze(R[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,le,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(te){re?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,R[xe].width,R[xe].height,Y,Q,R[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,R[xe].width,R[xe].height,0,Y,Q,R[xe].data);for(let st=0;st<Ie.length;st++){let ke=Ie[st].image[xe].image;re?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,ke.width,ke.height,Y,Q,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,le,ke.width,ke.height,0,Y,Q,ke.data)}}else{re?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Y,Q,R[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,Y,Q,R[xe]);for(let st=0;st<Ie.length;st++){let At=Ie[st];re?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,Y,Q,At.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,le,Y,Q,At.image[xe])}}}E(y)&&y.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),_e.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ye(w,y,k,ue,se,_e){let z=r.convert(k.format,k.colorSpace),P=r.convert(k.type),O=M(k.internalFormat,z,P,k.normalized,k.colorSpace),j=n.get(y),te=n.get(k);if(te.__renderTarget=y,!j.__hasExternalTextures){let R=Math.max(1,y.width>>_e),G=Math.max(1,y.height>>_e);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,_e,O,R,G,y.depth,0,z,P,null):t.texImage2D(se,_e,O,R,G,0,z,P,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),fe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,se,te.__webglTexture,0,je(y)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,se,te.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(w,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){let ue=y.depthTexture,se=ue&&ue.isDepthTexture?ue.type:null,_e=_(y.stencilBuffer,se),z=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(y),_e,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(y),_e,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,_e,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,w)}else{let ue=y.textures;for(let se=0;se<ue.length;se++){let _e=ue[se],z=r.convert(_e.format,_e.colorSpace),P=r.convert(_e.type),O=M(_e.internalFormat,z,P,_e.normalized,_e.colorSpace);fe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(y),O,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(y),O,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,O,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ae(w,y,k){let ue=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(y.depthTexture);se.__renderTarget=y;let _e=ue?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),ue?pe(y.depthTexture,0):Me(y.depthTexture,0);let z=se.__webglTexture,P=je(y),O=ue?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,j=y.depthTexture.format===di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)fe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,O,z,0,P):s.framebufferTexture2D(s.FRAMEBUFFER,j,O,z,0);else if(y.depthTexture.format===di)fe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,O,z,0,P):s.framebufferTexture2D(s.FRAMEBUFFER,j,O,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(w){let y=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ue=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ue){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ue.removeEventListener("dispose",se)};ue.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=ue}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let ue=0;ue<6;ue++)ae(y.__webglFramebuffer[ue],w,ue);else w.texture.mipmaps.length>0?ae(y.__webglFramebuffer[0],w,0):ae(y.__webglFramebuffer,w,0);else if(k){y.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[ue]),y.__webglDepthbuffer[ue]===void 0)y.__webglDepthbuffer[ue]=s.createRenderbuffer(),Te(y.__webglDepthbuffer[ue],w,!1);else{let se=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,_e)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Te(y.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(w,y,k){let ue=n.get(w);y!==void 0&&ye(ue.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ce(w)}function ut(w){let y=w.texture,k=n.get(w),ue=n.get(y);w.addEventListener("dispose",H),D(w);let se=w.textures,_e=w.isWebGLCubeRenderTarget===!0,z=se.length>1;if(z||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=y.version,a.memory.textures++),_e){k.__webglFramebuffer=[];for(let P=0;P<6;P++)if(y.mipmaps.length>0){k.__webglFramebuffer[P]=[];for(let O=0;O<y.mipmaps.length;O++)k.__webglFramebuffer[P][O]=s.createFramebuffer()}else k.__webglFramebuffer[P]=s.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let P=0;P<y.mipmaps.length;P++)k.__webglFramebuffer[P]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(z)for(let P=0,O=se.length;P<O;P++){let j=n.get(se[P]);j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&fe(w)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let P=0;P<se.length;P++){let O=se[P];k.__webglColorRenderbuffer[P]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[P]);let j=r.convert(O.format,O.colorSpace),te=r.convert(O.type),R=M(O.internalFormat,j,te,O.normalized,O.colorSpace,w.isXRRenderTarget===!0),G=je(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,G,R,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.RENDERBUFFER,k.__webglColorRenderbuffer[P])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),it(s.TEXTURE_CUBE_MAP,y);for(let P=0;P<6;P++)if(y.mipmaps.length>0)for(let O=0;O<y.mipmaps.length;O++)ye(k.__webglFramebuffer[P][O],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+P,O);else ye(k.__webglFramebuffer[P],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);E(y)?v(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(z){for(let P=0,O=se.length;P<O;P++){let j=se[P],te=n.get(j),R=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(R,te.__webglTexture),it(R,j),ye(k.__webglFramebuffer,w,j,s.COLOR_ATTACHMENT0+P,R,0),E(j)&&v(R)}t.unbindTexture()}else{let P=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(P,ue.__webglTexture),it(P,y),y.mipmaps.length>0)for(let O=0;O<y.mipmaps.length;O++)ye(k.__webglFramebuffer[O],w,y,s.COLOR_ATTACHMENT0,P,O);else ye(k.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,P,0);E(y)?v(P):y.mipmaps.length>0&&s.texParameteri(P,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ce(w)}function N(w){let y=w.textures;for(let k=0,ue=y.length;k<ue;k++){let se=y[k];if(E(se)&&se.mipmapsAutoUpdate===!0){let _e=A(w),z=n.get(se).__webglTexture;t.bindTexture(_e,z),v(_e),t.unbindTexture()}}}let St=[];function tt(w){if(w.samples>0){if(fe(w)===!1){let y=w.textures,k=w.width,ue=w.height,se=s.COLOR_BUFFER_BIT,_e=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=n.get(w),P=y.length>1;if(P)for(let j=0;j<y.length;j++)t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let j=0;j<y.length;j++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),P){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let te=n.get(y[j]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,k,ue,0,0,k,ue,se,s.NEAREST),l===!0&&(St.length=0,St.push(s.COLOR_ATTACHMENT0+j),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&St.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),P)for(let j=0;j<y.length;j++){t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let te=n.get(y[j]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function je(w){return Math.min(i.maxSamples,w.samples)}function fe(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function yt(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function We(w,y){let k=w.colorSpace,ue=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==fn&&k!==Fi&&(lt.getTransfer(k)===Tt?(ue!==Un||se!==vn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",k)),y}function ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ie,this.getTextureUnits=me,this.setTextureUnits=ve,this.setTexture2D=Me,this.setTexture2DArray=Ae,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=$e,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=fe,this.dispose=J}function Yy(s,e){function t(n,i=Fi){let r,a=lt.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return s.BYTE;if(n===bh)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===bl)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===wh)return s.ALPHA;if(n===Ah)return s.RGB;if(n===Un)return s.RGBA;if(n===ei)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===wl)return s.RED;if(n===Al)return s.RED_INTEGER;if(n===ts)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===za||n===ka||n===Ha||n===Ga)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Ol||n===Fl||n===Bl||n===Va||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Wa||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:Zy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Wn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new $h,g={},b=t.getContextAttributes(),E=null,v=null,A=[],M=[],_=new ce,T=null,D=null,C=new Vt;C.viewport=new _t;let B=new Vt;B.viewport=new _t;let H=[C,B],U=new vl,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Me=A[X];return Me===void 0&&(Me=new hr,A[X]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(X){let Me=A[X];return Me===void 0&&(Me=new hr,A[X]=Me),Me.getGripSpace()},this.getHand=function(X){let Me=A[X];return Me===void 0&&(Me=new hr,A[X]=Me),Me.getHandSpace()};function ne(X){let Me=M.indexOf(X.inputSource);if(Me===-1)return;let Ae=A[Me];Ae!==void 0&&(Ae.update(X.inputSource,X.frame,c||a),Ae.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){i.removeEventListener("select",ne),i.removeEventListener("selectstart",ne),i.removeEventListener("selectend",ne),i.removeEventListener("squeeze",ne),i.removeEventListener("squeezestart",ne),i.removeEventListener("squeezeend",ne),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",ee);for(let X=0;X<A.length;X++){let Me=M[X];Me!==null&&(M[X]=null,A[X].disconnect(Me))}V=null,J=null,p.reset();for(let X in g)delete g[X];if(e.setRenderTarget(E),f=null,d=null,u=null,i=null,v=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",ne),i.addEventListener("selectstart",ne),i.addEventListener("selectend",ne),i.addEventListener("squeeze",ne),i.addEventListener("squeezestart",ne),i.addEventListener("squeezeend",ne),i.addEventListener("end",q),i.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?di:ei,Ue=b.stencil?Is:Xn);let Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ne),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new wn(d.textureWidth,d.textureHeight,{format:Un,type:vn,depthTexture:new Ci(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(X){for(let Me=0;Me<X.removed.length;Me++){let Ae=X.removed[Me],Ue=M.indexOf(Ae);Ue>=0&&(M[Ue]=null,A[Ue].disconnect(Ae))}for(let Me=0;Me<X.added.length;Me++){let Ae=X.added[Me],Ue=M.indexOf(Ae);if(Ue===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=M.length){M.push(Ae),Ue=Ne;break}else if(M[Ne]===null){M[Ne]=Ae,Ue=Ne;break}if(Ue===-1)break}let pe=A[Ue];pe&&pe.connect(Ae)}}function I(X,Me){Me===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Me.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Me=X.near,Ae=X.far;p.texture!==null&&(p.depthNear>0&&(Me=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),U.near=B.near=C.near=Me,U.far=B.far=C.far=Ae,(V!==U.near||J!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,J=U.far),U.layers.mask=X.layers.mask|6,C.layers.mask=U.layers.mask&-5,B.layers.mask=U.layers.mask&-3;let Ue=X.parent,pe=U.cameras;I(U,Ue);for(let Ne=0;Ne<pe.length;Ne++)I(pe[Ne],Ue);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),ie(X,U,Ue)};function ie(X,Me,Ae){Ae===null?X.matrix.copy(Me.matrixWorld):(X.matrix.copy(Ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(Me.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Me.projectionMatrix),X.projectionMatrixInverse.copy(Me.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(X){return g[X]};let me=null;function ve(X,Me){if(h=Me.getViewerPose(c||a),m=Me,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ue=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let qe=0;qe<Ae.length;qe++){let it=Ae[qe],ht=null;if(f!==null)ht=f.getViewport(it);else{let ge=u.getViewSubImage(d,it);ht=ge.viewport,qe===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let oe=H[qe];oe===void 0&&(oe=new Vt,oe.layers.enable(qe),oe.viewport=new _t,H[qe]=oe),oe.matrix.fromArray(it.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(it.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ht.x,ht.y,ht.width,ht.height),qe===0&&(U.matrix.copy(oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(oe)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let qe=u.getDepthInformation(Ae[0]);qe&&qe.isValid&&qe.texture&&p.init(qe,i.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let qe=0;qe<Ae.length;qe++){let it=Ae[qe].camera;if(it){let ht=g[it];ht||(ht=new ma,g[it]=ht);let oe=u.getCameraImage(it);ht.sourceTexture=oe}}}}for(let Ae=0;Ae<A.length;Ae++){let Ue=M[Ae],pe=A[Ae];Ue!==null&&pe!==void 0&&pe.update(Ue,Me,c||a)}me&&me(X,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}let He=new Qf;He.setAnimationLoop(ve),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}},Jy=new et,cp=new rt;cp.set(-1,0,0,0,1,0,0,0,1);function $y(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Bh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,b,E,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,b,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),E=b.envMap,v=b.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jy(s,e,t,n){let i={},r={};function a(b,E){let v=E.program;n.uniformBlockBinding(b,v,i[b.id])}function o(b,E){let v=i[b.id];v===void 0&&(m(b),v=l(b),i[b.id]=v,b.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(b,A);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let E=s.createBuffer(),v=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,v,A),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(b){let E=i[b.id],v=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let M=0,_=v.length;M<_;M++){let T=v[M];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],M,D,A);else h(T,M,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,E,v,A){if(d(b,E,v,A)===!0){let M=b.__offset,_=b.value;if(Array.isArray(_)){let T=0;for(let D=0;D<_.length;D++){let C=_[D],B=x(C,!0);u(C,b.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,b.__data)}}function u(b,E,v){typeof b=="number"||typeof b=="boolean"?E[v]=b:b.isMatrix3?(E[v]=b.elements[0],E[v+1]=b.elements[1],E[v+2]=b.elements[2],E[v+3]=0,E[v+4]=b.elements[3],E[v+5]=b.elements[4],E[v+6]=b.elements[5],E[v+7]=0,E[v+8]=b.elements[6],E[v+9]=b.elements[7],E[v+10]=b.elements[8],E[v+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-v),v):b.toArray(E,v)}function d(b,E,v,A){let M=b.value,_=E+"_"+v;if(Array.isArray(M)){A[_]===void 0&&(A[_]=[]);let T=A[_],D=!1;for(let C=0;C<M.length;C++)f(M[C],T,C)===!0&&(D=!0);return D}return f(M,A,_)}function f(b,E,v){if(E[v]===void 0)return typeof b=="number"||typeof b=="boolean"?E[v]=b:ArrayBuffer.isView(b)?E[v]=b.slice():E[v]=b.clone(),!0;{let A=E[v];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function m(b){let E=b.uniforms,v=0,A=16;for(let _=0,T=E.length;_<T;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,B=D.length;C<B;C++){let H=D[C],U=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(E[_])||Array.isArray(H.value),J=v;for(let q=0,ee=U.length;q<ee;q++){let I=U[q],ie=x(I,V),me=v%A,ve=me%ie.boundary,He=me+ve;v+=ve,He!==0&&A-He<ie.storage&&(v+=A-He),q===0&&(J=v),v+=ie.storage}let ne=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ne((v-J)/Float32Array.BYTES_PER_ELEMENT),H.__offset=J}}let M=v%A;return M>0&&(v+=A-M),b.__size=v,b.__cache={},this}function x(b,E){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(b){let E=b.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:g}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function ev(){return fi===null&&(fi=new fr(Qy,16,16,ts,qn),fi.name="DFG_LUT",fi.minFilter=Yt,fi.magFilter=Yt,fi.wrapS=Ln,fi.wrapT=Ln,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Nr=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Cl,Rl,Al]),g=new Set([vn,Xn,Pr,Is,Tl,El]),b=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,_=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,H=null,U=null,V=null,J=null;this._outputColorSpace=zt;let ne=0,q=0,ee=null,I=-1,ie=null,me=new _t,ve=new _t,He=null,X=new Ve(0),Me=0,Ae=t.width,Ue=t.height,pe=1,Ne=null,xt=null,qe=new _t(0,0,Ae,Ue),it=new _t(0,0,Ae,Ue),ht=!1,oe=new Zi,ge=new sl,de=!1,Re=!1,ye=new et,Te=new L,ae=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ut(){return ee===null?pe:1}let N=n;function St(S,F){return t.getContext(S,F)}let tt,je,fe,yt,We,ze,w,y,k,ue,se,_e,z,P,O,j,te,R,G,Y,Q,le,re;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){let F="webgl2";if(N=St(F,S),N===null)throw St(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(S){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ke("WebGLRenderer: "+S.message),S}function Pe(){tt=new ux(N),tt.init(),Q=new Yy(N,tt),je=new ex(N,tt,e,Q),fe=new Xy(N,tt),je.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),U=N.createFramebuffer(),V=N.createFramebuffer(),J=N.createFramebuffer(),yt=new px(N),We=new Iy,ze=new qy(N,tt,fe,We,je,Q,yt),w=new hx(C),y=new f0(N),le=new j_(N,y),k=new dx(N,y,yt,le),ue=new gx(N,k,y,le,yt),R=new mx(N,je,ze),O=new tx(We),se=new Py(C,w,tt,je,le,O),_e=new $y(C,We),z=new Dy,P=new zy(tt),te=new $_(C,w,fe,ue,m,l),j=new Wy(C,ue,je),re=new jy(N,yt,je,fe),G=new Q_(N,tt,yt),Y=new fx(N,tt,yt),yt.programs=se.programs,C.capabilities=je,C.extensions=tt,C.properties=We,C.renderLists=z,C.shadowMap=j,C.state=fe,C.info=yt}x!==vn&&(D=new xx(x,t.width,t.height,o,i,r));let he=new jh(C,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(S){S===void 0||S===pe||(pe=S,this.setSize(Ae,Ue,!1))},this.getSize=function(S){return S.set(Ae,Ue)},this.setSize=function(S,F,$=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=S,Ue=F,t.width=Math.floor(S*pe),t.height=Math.floor(F*pe),$===!0&&(t.style.width=S+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Ae*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(S,F,$){Ae=S,Ue=F,pe=$,t.width=Math.floor(S*$),t.height=Math.floor(F*$),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(x===vn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(me)},this.getViewport=function(S){return S.copy(qe)},this.setViewport=function(S,F,$,Z){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,F,$,Z),fe.viewport(me.copy(qe).multiplyScalar(ut()).round())},this.getScissor=function(S){return S.copy(it)},this.setScissor=function(S,F,$,Z){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,F,$,Z),fe.scissor(ve.copy(it).multiplyScalar(ut()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(S){fe.setScissorTest(ht=S)},this.setOpaqueSort=function(S){Ne=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,$=!0){let Z=0;if(S){let K=!1;if(ee!==null){let Se=ee.texture.format;K=p.has(Se)}if(K){let Se=ee.texture.type,Fe=g.has(Se),be=te.getClearColor(),we=te.getClearAlpha(),Ye=be.r,Qe=be.g,ft=be.b;Fe?(b[0]=Ye,b[1]=Qe,b[2]=ft,b[3]=we,N.clearBufferuiv(N.COLOR,0,b)):(E[0]=Ye,E[1]=Qe,E[2]=ft,E[3]=we,N.clearBufferiv(N.COLOR,0,E))}else Z|=N.COLOR_BUFFER_BIT}F&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D!==null&&D.dispose(),te.dispose(),z.dispose(),P.dispose(),ze.dispose(),We.dispose(),w.dispose(),ue.dispose(),k.dispose(),le.dispose(),re.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",mt),he.removeEventListener("sessionend",Ut),rn.stop()};function Ze(S){S.preventDefault(),la("WebGLRenderer: Context Lost."),B=!0}function Ie(){la("WebGLRenderer: Context Restored."),B=!1;let S=yt.autoReset,F=j.enabled,$=j.autoUpdate,Z=j.needsUpdate,K=j.type;Pe(),yt.autoReset=S,j.enabled=F,j.autoUpdate=$,j.needsUpdate=Z,j.type=K}function xe(S){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let F=S.target;F.removeEventListener("dispose",st),At(F)}function At(S){ke(S),We.remove(S)}function ke(S){let F=We.get(S).programs;F!==void 0&&(F.forEach(function($){se.releaseProgram($)}),(S.isShaderMaterial||S.isNodeMaterial)&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,$,Z,K,Se){F===null&&(F=Ce);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,be=Np(S,F,$,Z,K);fe.setMaterial(Z,Fe);let we=$.index,Ye=1;if(Z.wireframe===!0){if(we=k.getWireframeAttribute($),we===void 0)return;Ye=2}let Qe=$.drawRange,ft=$.attributes.position,Ge=Qe.start*Ye,dt=(Qe.start+Qe.count)*Ye;Se!==null&&(Ge=Math.max(Ge,Se.start*Ye),dt=Math.min(dt,(Se.start+Se.count)*Ye)),we!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,we.count)):ft!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,ft.count));let Bt=dt-Ge;if(Bt<0||Bt===1/0)return;le.setup(K,Z,be,$,we);let Rt,Et=G;if(we!==null&&(Rt=y.get(we),Et=Y,Et.setIndex(Rt)),K.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*ut()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(K.isLine){let an=Z.linewidth;an===void 0&&(an=1),fe.setLineWidth(an*ut()),K.isLineSegments?Et.setMode(N.LINES):K.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else K.isPoints?Et.setMode(N.POINTS):K.isSprite&&Et.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let an=K._multiDrawStarts,Be=K._multiDrawCounts,un=K._multiDrawCount,vt=we?y.get(we).bytesPerElement:1,rs=We.get(Z).currentProgram.getUniforms();for(let on=0;on<un;on++)rs.setValue(N,"_gl_DrawID",on),Et.render(an[on]/vt,Be[on])}else if(K.isInstancedMesh)Et.renderInstances(Ge,Bt,K.count);else if($.isInstancedBufferGeometry){let an=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,an);Et.renderInstances(Ge,Bt,Be)}else Et.render(Ge,Bt)};function Le(S,F,$,Z){H!==null&&S.isNodeMaterial&&H.setObject(Z,S),de===!0&&O.setState(S,$,!1),S.transparent===!0&&S.side===yn&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Vr(S,F,Z),S.side=ci,S.needsUpdate=!0,Vr(S,F,Z),S.side=yn):Vr(S,F,Z)}this.compile=function(S,F,$=null){$===null&&($=S),H!==null&&H.renderStart(S,F,$),M=P.get($),M.init(F),T.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),S!==$&&S.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),Re=this.localClippingEnabled,de=O.init(this.clippingPlanes,Re),de===!0&&O.setGlobalState(this.clippingPlanes,F),H!==null&&j.render(M.state.shadowsArray,$,F);let Z=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let be=Se[Fe];Le(be,$,F,K),Z.add(be)}else Le(Se,$,F,K),Z.add(Se)}),M=T.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(S,F,$=null){let Z=this.compile(S,F,$);return new Promise(K=>{function Se(){if(Z.forEach(function(Fe){let we=We.get(Fe).currentProgram;(we===void 0||we.isReady())&&Z.delete(Fe)}),Z.size===0){K(S);return}setTimeout(Se,10)}tt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Oe=null;function Je(S){Oe&&Oe(S)}function mt(){rn.stop()}function Ut(){rn.start()}let rn=new Qf;rn.setAnimationLoop(Je),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(S){Oe=S,he.setAnimationLoop(S),S===null?rn.stop():rn.start()},he.addEventListener("sessionstart",mt),he.addEventListener("sessionend",Ut),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(S,F);let $=he.enabled===!0&&he.isPresenting===!0,Z=D!==null&&(ee===null||$)&&D.begin(C,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,F,ee),M=P.get(S,T.length),M.init(F),M.state.textureUnits=ze.getTextureUnits(),T.push(M),ye.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ge.setFromArrayCamera(F):oe.setFromProjectionMatrix(ye,Dn,F.reversedDepth),Re=this.localClippingEnabled,de=O.init(this.clippingPlanes,Re),A=z.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&Pn(Fe,F,-1/0,C.sortObjects)}Pn(S,F,0,C.sortObjects),A.finish(),H!==null&&H.updateLights(M.state.lightsArray),C.sortObjects===!0&&A.sort(Ne,xt),$e=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,$e&&te.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&O.beginShadows();let K=M.state.shadowsArray;if(j.render(K,S,F),de===!0&&O.endShadows(),(Z&&D.hasRenderPass())===!1){let Fe=A.opaque,be=A.transmissive;if(M.setupLights(),F.isArrayCamera){let we=F.cameras;if(be.length>0)for(let Ye=0,Qe=we.length;Ye<Qe;Ye++){let ft=we[Ye];Gr(Fe,be,S,ft)}$e&&te.render(S);for(let Ye=0,Qe=we.length;Ye<Qe;Ye++){let ft=we[Ye];Bn(A,S,ft,ft.viewport)}}else be.length>0&&Gr(Fe,be,S,F),$e&&te.render(S),Bn(A,S,F)}ee!==null&&q===0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee)),Z&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,F),le.resetDefaultState(),I=-1,ie=null,T.pop(),T.length>0?(M=T[T.length-1],ze.setTextureUnits(M.state.textureUnits),de===!0&&O.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function Pn(S,F,$,Z){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Fe=F.isArrayCamera?ge:oe;if(!S.frustumCulled||S.intersectsFrustum(Fe)){Z&&ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let be=ue.update(S),we=S.material;we.visible&&A.push(S,be,we,$,ae.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=F.isArrayCamera?ge:oe;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let be=ue.update(S),we=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ae.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ae.copy(be.boundingSphere.center)),ae.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){let Ye=be.groups;for(let Qe=0,ft=Ye.length;Qe<ft;Qe++){let Ge=Ye[Qe],dt=we[Ge.materialIndex];dt&&dt.visible&&A.push(S,be,dt,$,ae.z,Ge,F)}}else we.visible&&A.push(S,be,we,$,ae.z,null,F)}}}let Se=S.children;for(let Fe=0,be=Se.length;Fe<be;Fe++)Pn(Se[Fe],F,$,Z)}function Bn(S,F,$,Z){let{opaque:K,transmissive:Se,transparent:Fe}=S;M.setupLightsView($),de===!0&&O.setGlobalState(C.clippingPlanes,$),Z&&fe.viewport(me.copy(Z)),K.length>0&&ss(K,F,$),Se.length>0&&ss(Se,F,$),Fe.length>0&&ss(Fe,F,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Gr(S,F,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ge=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new wn(1,1,{generateMipmaps:!0,type:Ge?qn:vn,minFilter:ui,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Se=M.state.transmissionRenderTarget[Z.id],Fe=Z.viewport||me;Se.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),we=C.getActiveCubeFace(),Ye=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(X),Me=C.getClearAlpha(),Me<1&&C.setClearColor(16777215,.5),C.clear(),$e&&te.render($);let Qe=C.toneMapping;C.toneMapping=hi;let ft=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),de===!0&&O.setGlobalState(C.clippingPlanes,Z),ss(S,$,Z),ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Bt=F.length;dt<Bt;dt++){let Rt=F[dt],{object:Et,geometry:an,material:Be,group:un}=Rt;if(Be.side===yn&&Et.layers.test(Z.layers)){let vt=Be.side;Be.side=nn,Be.needsUpdate=!0,so(Et,$,Z,an,Be,un),Be.side=vt,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se))}C.setRenderTarget(be,we,Ye),C.setClearColor(X,Me),ft!==void 0&&(Z.viewport=ft),C.toneMapping=Qe}function ss(S,F,$){let Z=F.isScene===!0?F.overrideMaterial:null;for(let K=0,Se=S.length;K<Se;K++){let Fe=S[K],{object:be,geometry:we,group:Ye}=Fe,Qe=Fe.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),be.layers.test($.layers)&&so(be,F,$,we,Qe,Ye)}}function so(S,F,$,Z,K,Se){H!==null&&K.isNodeMaterial&&H.setObject(S,K),S.onBeforeRender(C,F,$,Z,K,Se),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(C,F,$,Z,S,Se),K.transparent===!0&&K.side===yn&&K.forceSinglePass===!1?(K.side=nn,K.needsUpdate=!0,C.renderBufferDirect($,F,Z,K,S,Se),K.side=ci,K.needsUpdate=!0,C.renderBufferDirect($,F,Z,K,S,Se),K.side=yn):C.renderBufferDirect($,F,Z,K,S,Se),S.onAfterRender(C,F,$,Z,K,Se)}function ro(S){let F=0;for(let $ of S)$.texture!==null&&F++;return F}function Vr(S,F,$){F.isScene!==!0&&(F=Ce);let Z=We.get(S),K=M.state.lights,Se=M.state.shadowsArray,Fe=K.state.version,be=se.getParameters(S,K.state,Se,F,$,M.state.lightProbeGridArray),we=se.getProgramCacheKey(be),Ye=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=w.get(S.envMap||Z.environment,Qe),Z.envMapRotation=Z.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ye===void 0&&(S.addEventListener("dispose",st),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map);let ft=Ye.get(we);if(ft!==void 0){if(Z.currentProgram===ft&&Z.lightsStateVersion===Fe)return ku(S,be),ft}else be.uniforms=se.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,$,be),S.onBeforeCompile(be,C),ft=se.acquireProgram(be,we),Ye.set(we,ft),Z.uniforms=be.uniforms;let Ge=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=O.uniform),ku(S,be),Z.needsLights=Op(S),Z.lightsStateVersion=Fe,Z.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.sunLights.value=K.state.sun,Ge.sunLightShadows.value=K.state.sunShadow,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.sunShadowMatrix.value=K.state.sunShadowMatrix,Ge.sunShadowCascade.value=K.state.sunShadowCascade,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=ro(M.state.lightProbeGridArray),Z.currentProgram=ft,Z.uniformsList=null,ft}function Dp(S,F,$,Z,K){let Se=We.get(S),Fe=Se.currentProgram.id+","+Z+","+K,be=Se.programVariants.get(Fe);return be===void 0?(be=Vr(S,F,$),Se.programVariants.set(Fe,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=K),be}function zu(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ku(S,F){let $=We.get(S);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Np(S,F,$,Z,K){F.isScene!==!0&&(F=Ce),ze.resetTextureUnits();let Se=F.fog,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,be=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,we=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=w.get(Z.envMap||Fe,we),Qe=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ft=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,Bt=!!$.morphAttributes.color,Rt=hi;Z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,an=Et!==void 0?Et.length:0,Be=We.get(Z),un=M.state.lights;if(de===!0&&(Re===!0||S!==ie)){let It=S===ie&&Z.id===I;O.setState(Z,S,It)}let vt=!1,rs=!1;Z.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==un.state.version||K.isBatchedMesh&&Be.batching===!1||!K.isBatchedMesh&&Be.batching===!0||K.isBatchedMesh&&Be.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Be.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Be.instancing===!1||!K.isInstancedMesh&&Be.instancing===!0||K.isSkinnedMesh&&Be.skinning===!1||!K.isSkinnedMesh&&Be.skinning===!0||K.isInstancedMesh&&Be.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Be.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Be.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Be.instancingMorph===!1&&K.morphTexture!==null||Be.envMap!==Ye||Z.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==O.numPlanes||Be.numIntersection!==O.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==ft||Be.morphTargets!==Ge||Be.morphNormals!==dt||Be.morphColors!==Bt||Be.morphTargetsCount!==an||Be.numLightProbeGrids!==ro(M.state.lightProbeGridArray)?vt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Rt)&&(rs=!0):(vt=!0,Be.__version=Z.version);let on=Be.currentProgram;(vt===!0||rs===!0)&&(on=rs===!0?Dp(Z,F,K,be,Rt):Vr(Z,F,K),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,on,Be));let ao=!1,zi=!1,as=!1,gt=on.getUniforms(),jt=Be.uniforms;if(fe.useProgram(on.program)&&(ao=!0,zi=!0,as=!0),Z.id!==I&&(I=Z.id,zi=!0),ao||ie!==S){fe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(N,"projectionMatrix",S.projectionMatrix),gt.setValue(N,"viewMatrix",S.matrixWorldInverse);let qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(N,Te.setFromMatrixPosition(S.matrixWorld)),je.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&gt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,zi=!0,as=!0)}if(Be.needsLights&&(un.state.sunShadowMap.length>0&&gt.setValue(N,"sunShadowMap",un.state.sunShadowMap,ze),un.state.directionalShadowMap.length>0&&gt.setValue(N,"directionalShadowMap",un.state.directionalShadowMap,ze),un.state.spotShadowMap.length>0&&gt.setValue(N,"spotShadowMap",un.state.spotShadowMap,ze),un.state.pointShadowMap.length>0&&gt.setValue(N,"pointShadowMap",un.state.pointShadowMap,ze)),K.isSkinnedMesh){gt.setOptional(N,K,"bindMatrix"),gt.setOptional(N,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(N,"boneTexture",It.boneTexture,ze))}K.isBatchedMesh&&(gt.setOptional(N,K,"batchingTexture"),gt.setValue(N,"batchingTexture",K._matricesTexture,ze),gt.setOptional(N,K,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",K._indirectTexture,ze),gt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",K._colorsTexture,ze));let zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&R.update(K,$,on),(zi||Be.receiveShadow!==K.receiveShadow)&&(Be.receiveShadow=K.receiveShadow,gt.setValue(N,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(jt.envMapIntensity.value=F.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=ev()),zi){if(gt.setValue(N,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Up(jt,as),Se&&Z.fog===!0&&_e.refreshFogUniforms(jt,Se),_e.refreshMaterialUniforms(jt,Z,pe,Ue,M.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let It=v,qt=0;for(let Kn of M.state.lightProbeGridArray)Kn.texture!==null&&(It.textures[qt]=Kn.texture,It.min[qt]=Kn.boundingBox.min,It.max[qt]=Kn.boundingBox.max,It.resolution[qt]=Kn.resolution,It.intensity[qt]=Kn.intensity,qt++);for(let Kn in It)It[Kn].length=qt;jt.probesSH.value=It.textures,jt.probesMin.value=It.min,jt.probesMax.value=It.max,jt.probesResolution.value=It.resolution,jt.probesIntensity.value=It.intensity}Dr.upload(N,zu(Be),jt,ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Dr.upload(N,zu(Be),jt,ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&gt.setValue(N,"center",K.center),gt.setValue(N,"modelViewMatrix",K.modelViewMatrix),gt.setValue(N,"normalMatrix",K.normalMatrix),gt.setValue(N,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let It=Z.uniformsGroups;for(let qt=0,Kn=It.length;qt<Kn;qt++){let Gu=It[qt];re.update(Gu,on),re.bind(Gu,on)}}return on}function Up(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Op(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,F,$){let Z=We.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),We.get(S.texture).__webglTexture=F,We.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let $=We.get(S);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,$=0){ee=S,ne=F,q=$;let Z=null,K=!1,Se=!1;if(S){let be=We.get(S);if(be.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),me.copy(S.viewport),ve.copy(S.scissor),He=S.scissorTest,fe.viewport(me),fe.scissor(ve),fe.setScissorTest(He),I=-1;return}else if(be.__webglFramebuffer===void 0)ze.setupRenderTarget(S);else if(be.__hasExternalTextures)ze.rebindTextures(S,We.get(S.texture).__webglTexture,We.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Se=!0);let Ye=We.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[F])?Z=Ye[F][$]:Z=Ye[F],K=!0):S.samples>0&&ze.useMultisampledRTT(S)===!1?Z=We.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?Z=Ye[$]:Z=Ye,me.copy(S.viewport),ve.copy(S.scissor),He=S.scissorTest}else me.copy(qe).multiplyScalar(pe).round(),ve.copy(it).multiplyScalar(pe).round(),He=ht;if($!==0&&(Z=U),fe.bindFramebuffer(N.FRAMEBUFFER,Z)&&fe.drawBuffers(S,Z),fe.viewport(me),fe.scissor(ve),fe.setScissorTest(He),K){let be=We.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,$)}else if(Se){let be=F;for(let we=0;we<S.textures.length;we++){let Ye=We.get(S.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Ye.__webglTexture,$,be)}}else if(S!==null&&$!==0){let be=We.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,$)}I=-1};function Hu(S){let F=We.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=je.textureFormatReadable(S.format),F.__typeReadable=je.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,$,Z,K,Se,Fe,be=0){if(!(S&&S.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(we=we[Fe]),Array.isArray(we)&&(we=we[0]),we){let Ye=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,we);try{let Qe=S.textures[be],ft=Qe.format,Ge=Qe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let dt=Hu(Qe);if(dt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-Z&&$>=0&&$<=S.height-K&&N.readPixels(F,$,Z,K,Q.convert(ft),Q.convert(Ge),Se)}finally{fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(S,F,$,Z,K,Se,Fe,be=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(we=we[Fe]),Array.isArray(we)&&(we=we[0]),we)if(F>=0&&F<=S.width-Z&&$>=0&&$<=S.height-K){let Ye=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,we);let Qe=S.textures[be],ft=Qe.format,Ge=Qe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let dt=Hu(Qe);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(F,$,Z,K,Q.convert(ft),Q.convert(Ge),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ye);let Rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Mf(N,Rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Bt),N.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,$=0){let Z=Math.pow(2,-$),K=Math.floor(S.image.width*Z),Se=Math.floor(S.image.height*Z),Fe=F!==null?F.x:0,be=F!==null?F.y:0;ze.setTexture2D(S,0),fe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Fe,be,K,Se),fe.unbindTexture()},this.copyTextureToTexture=function(S,F,$=null,Z=null,K=0,Se=0){let Fe,be,we,Ye,Qe,ft,Ge,dt,Bt,Rt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if($!==null)Fe=$.max.x-$.min.x,be=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,Qe=$.min.y,ft=$.isBox3?$.min.z:0;else{let gt=Math.pow(2,-K);Fe=Math.floor(S.width*gt),be=Math.floor(S.height*gt),S.isDataArrayTexture?we=Rt.depth:S.isData3DTexture?we=Math.floor(Rt.depth*gt):we=1,Ye=0,Qe=0,ft=0}Z!==null?(Ge=Z.x,dt=Z.y,Bt=Z.z):(Ge=0,dt=0,Bt=0);let Et=Q.convert(F.format),an=Q.convert(F.type),Be;F.isData3DTexture?(ze.setTexture3D(F,0),Be=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),Be=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),Be=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let un=fe.getParameter(N.UNPACK_ROW_LENGTH),vt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),rs=fe.getParameter(N.UNPACK_SKIP_PIXELS),on=fe.getParameter(N.UNPACK_SKIP_ROWS),ao=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,ft);let zi=S.isDataArrayTexture||S.isData3DTexture,as=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let gt=We.get(S),jt=We.get(F),zn=We.get(gt.__renderTarget),It=We.get(jt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,zn.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<we;qt++)zi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(S).__webglTexture,K,ft+qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(F).__webglTexture,Se,Bt+qt)),N.blitFramebuffer(Ye,Qe,Ye+Fe,Qe+be,Ge,dt,Ge+Fe,dt+be,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||We.has(S)){let gt=We.get(S),jt=We.get(F);fe.bindFramebuffer(N.READ_FRAMEBUFFER,V),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,J);for(let zn=0;zn<we;zn++)zi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,K,ft+zn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,K),as?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.__webglTexture,Se,Bt+zn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jt.__webglTexture,Se),K!==0?N.blitFramebuffer(Ye,Qe,Ye+Fe,Qe+be,Ge,dt,Ge+Fe,dt+be,N.COLOR_BUFFER_BIT,N.NEAREST):as?N.copyTexSubImage3D(Be,Se,Ge,dt,Bt+zn,Ye,Qe,Fe,be):N.copyTexSubImage2D(Be,Se,Ge,dt,Ye,Qe,Fe,be);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else as?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Be,Se,Ge,dt,Bt,Fe,be,we,Et,an,Rt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,Se,Ge,dt,Bt,Rt.width,Rt.height,we,Et,Rt.data):N.texSubImage3D(Be,Se,Ge,dt,Bt,Fe,be,we,Et,an,Rt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,Ge,dt,Fe,be,Et,an,Rt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Ge,dt,Rt.width,Rt.height,Et,Rt.data):N.texSubImage2D(N.TEXTURE_2D,Se,Ge,dt,Fe,be,Et,an,Rt);fe.pixelStorei(N.UNPACK_ROW_LENGTH,un),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,rs),fe.pixelStorei(N.UNPACK_SKIP_ROWS,on),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,ao),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Be),fe.unbindTexture()},this.initRenderTarget=function(S){We.get(S).__webglFramebuffer===void 0&&ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ze.setTextureCube(S,0):S.isData3DTexture?ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ze.setTexture2DArray(S,0):ze.setTexture2D(S,0),fe.unbindTexture()},this.resetState=function(){ne=0,q=0,ee=null,fe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var tv=new Float64Array(1),fb=new Int32Array(tv.buffer);function Qh(s,e){if(e===Rh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ir||e===Xa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ir)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function up(s){let e=new Map,t=new Map,n=s.clone();return dp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)dp(s.children[n],e.children[n],t)}var fc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new pc(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pc(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);a=Ui.resolveURL(c,this.path)}else a=Ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_p){try{a[ct.KHR_BINARY_GLTF]=new Mu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new su;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new Su(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new bu;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Tu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function nv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ft(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},iu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ni(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cn(h),c.distance=u;break;case"spot":c=new Ia(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},su=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let i=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(r,r)}return Promise.all(i)}},ou=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},lu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},uu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],fn),Promise.all(i)}},fu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],fn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(i)}},mu=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},gu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},_u=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},xu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},vu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let x=new et,p=new L,g=new Dt,b=new L(1,1,1),E=new xs(m.geometry,m.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&b.fromBufferAttribute(l.SCALE,A),E.setMatrixAt(A,x.compose(p,g,b));let v=null;for(let A in l)if(A==="_COLOR_0"){let M=l[A];E.instanceColor=new Ai(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(v===null){let _=E.geometry;v=new Pt,v.name=_.name;for(let T in _.attributes)v.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)v.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)v.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),E.geometry=v}let M=l[A];v.setAttribute(A,new Ai(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},_p="glTF",$a=12,fp={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$a,r=new DataView(e,$a),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===fp.JSON){let c=new Uint8Array(e,$a+a,o);this.content=n.decode(c)}else if(l===fp.BIN){let c=$a+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=wu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=wu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Fr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}u(f)},o,c,fn,d)})})}},bu=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Tu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},mc=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,p=-2*f+3*d,g=f-d,b=1-p,E=g-d+u;for(let v=0;v!==o;v++){let A=a[x+v+o],M=a[x+v+l]*h,_=a[m+v+o],T=a[m+v]*h;r[v]=b*A+E*M+p*_+g*T}return r}},iv=new Dt,Eu=class extends mc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return iv.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pp={9728:Ct,9729:Yt,9984:Cr,9985:Sl,9986:Ba,9987:ui},mp={33071:Ln,33648:rr,10497:Qn},eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sv={CUBICSPLINE:void 0,LINEAR:ps,STEP:fs},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),s.DefaultMaterial}function Ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function av(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ov(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lv(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nu(t.attributes):e=s.indices+":"+nu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+nu(s.targets[n]);return e}function nu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Au(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hv=new et,Ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new La(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(r,o,i),mi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ui.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=eu[i.type],o=Fr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new kt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=eu[i.type],c=Fr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,p;if(f&&f!==u){let g=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,E=t.cache.get(b);E||(x=new c(o,g*f,i.count*f/h),E=new Ti(x,f/h),t.cache.add(b,E)),p=new ni(E,l,d%f/h,m)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),p=new kt(x,l,m);if(i.sparse!==void 0){let g=eu.SCALAR,b=Fr[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new b(a[1],E,i.sparse.count*g),M=new c(a[2],v,i.sparse.count*l);o!==null&&(p=new kt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,T=A.length;_<T;_++){let D=A[_];if(p.setX(D,M[_*l]),l>=2&&p.setY(D,M[_*l+1]),l>=3&&p.setZ(D,M[_*l+2]),l>=4&&p.setW(D,M[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=pp[d.magFilter]||Yt,h.minFilter=pp[d.minFilter]||ui,h.wrapS=mp[d.wrapS]||Qn,h.wrapT=mp[d.wrapT]||Qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ct&&h.minFilter!==Yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let g=new Zt(p);g.needsUpdate=!0,f(g)}),t.load(Ui.resolveURL(d,r.path),x,void 0,m)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),mi(d,a),d.userData.mimeType=a.mimeType||cv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new pr,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ri,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Lt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ve(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,zt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yn);let h=r.alphaMode||tu.OPAQUE;if(h===tu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===tu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Xt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xt){let u=r.emissiveFactor;o.emissive=new Ve().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==Xt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ds(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return gp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=lv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=gp(new Pt,c,t),c.mode===On.TRIANGLE_STRIP?d=d.then(f=>Qh(f,Xa)):c.mode===On.TRIANGLE_FAN&&(d=d.then(f=>Qh(f,Ir))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?rv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=a[f],g,b=c[f];if(p.mode===On.TRIANGLES||p.mode===On.TRIANGLE_STRIP||p.mode===On.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&v?new qi(x,b):new nt(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===On.LINES)g=new Ki(x,b);else if(p.mode===On.LINE_STRIP)g=new ys(x,b);else if(p.mode===On.LINE_LOOP)g=new ua(x,b);else if(p.mode===On.POINTS)g=new da(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&ov(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),mi(g,r),p.extensions&&Ds(i,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ds(i,u[0],r),u[0];let d=new bt;r.extensions&&Ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Lr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new et;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wi(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,p=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let E=0,v=d.length;E<v;E++){let A=d[E],M=f[E],_=m[E],T=x[E],D=p[E];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,M,_,T,D);if(C)for(let B=0;B<C.length;B++)g.push(C[B])}let b=new Ra(r,void 0,g);return mi(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Yi:c.length>1?h=new bt:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),mi(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(up(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof en||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}is[r.path]===is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(is[r.path]){case is.weights:h=Ii;break;case is.rotation:h=Li;break;case is.translation:case is.scale:h=$i;break;default:n.itemSize===1?h=Ii:h=$i;break}let u=i.interpolation!==void 0?sv[i.interpolation]:ps,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let x=new h(l[f]+"."+is[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Au(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Li?Eu:mc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uv(s,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=Au(Fr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Au(Fr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new gn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function gp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=wu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),mi(s,e),uv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?av(s,e.targets,t):s})}var xp={type:"change"},Pu={type:"start"},vp={type:"end"},gc=new Ei,yp=new En,dv=Math.cos(70*Lr.DEG2RAD),$t=new L,Mn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cu=1e-6,Br=class extends Na{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Dt,this._lastTargetPosition=new L,this._quat=new Dt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new L,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new L,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pv.bind(this),this._onPointerDown=fv.bind(this),this._onPointerUp=mv.bind(this),this._onContextMenu=Sv.bind(this),this._onMouseWheel=xv.bind(this),this._onKeyDown=yv.bind(this),this._onTouchStart=vv.bind(this),this._onTouchMove=Mv.bind(this),this._onMouseDown=gv.bind(this),this._onMouseMove=_v.bind(this),this._interceptControlDown=bv.bind(this),this._interceptControlUp=Tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xp),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=$t.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gc.origin.copy(this.object.position),gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gc.direction))<dv?this.object.lookAt(this.target):(yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),gc.intersectPlane(yp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cu||this._lastTargetPosition.distanceToSquared(this.target)>Cu?(this.dispatchEvent(xp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;$t.copy(i).sub(this.target);let r=$t.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function mv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vp),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gv(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Mt.DOLLY;break;case ji.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Mt.ROTATE}break;case ji.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Pu)}function _v(s){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function xv(s){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(s.preventDefault(),this.dispatchEvent(Pu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(vp))}function yv(s){this.enabled!==!1&&this._handleKeyDown(s)}function vv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(s),this.state=Mt.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(s),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Mt.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Pu)}function Mv(s){switch(this._trackPointer(s),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Mt.NONE}}function Sv(s){this.enabled!==!1&&s.preventDefault()}function bv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var kr=class extends bi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new si;e.deleteAttribute("uv");let t=new Lt({side:nn}),n=new Lt,i=new Cn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new xs(e,n,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nt(e,zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nt(e,zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new nt(e,zr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new nt(e,zr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new nt(e,zr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new nt(e,zr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zr(s){return new wa({color:0,emissive:16777215,emissiveIntensity:s})}var ja=Uint8Array.fromBase64("Z2xURgIAAAA0bwEAXB4AAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2My4zLjMyIiwidmVyc2lvbiI6IjIuMCJ9LCJzY2VuZSI6MCwic2NlbmVzIjpbeyJuYW1lIjoiU2NlbmUiLCJub2RlcyI6WzI2XX1dLCJub2RlcyI6W3sibmFtZSI6IndyaXN0Iiwicm90YXRpb24iOlstMC41MDAwMDAwNTk2MDQ2NDQ4LC0wLjQ5OTk5OTk3MDE5NzY3NzYsLTAuNSwwLjVdLCJ0cmFuc2xhdGlvbiI6WzAuMDM5MTI2MDgzMjU0ODE0MTUsMC4wNTU3NzU0NzEwMzE2NjU4LDAuMDA5MTU3MTY2ODE2Mjk0MTkzXX0seyJuYW1lIjoidGh1bWItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDY0MzMwMDc3MTcxMzI1NywwLjE1ODI1NzI5MDcyMDkzOTY0LC0wLjIwOTM2NTIxODg3Nzc5MjM2LDAuODQ1ODgzMjUwMjM2NTExMl0sInNjYWxlIjpbMSwwLjk5OTk5OTk0MDM5NTM1NTIsMV0sInRyYW5zbGF0aW9uIjpbMC4wMTk5NjgzNjQzODc3NTA2MjYsMC4wMTk4MTcwNDQ5NTg0NzIyNTIsLTAuMDE4ODcxMzMzNDUwMDc4OTY0XX0seyJuYW1lIjoidGh1bWItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNDE4MjY3MTMwODUxNzQ1NiwwLjAzNTE5NDQ2MDMwMjU5MTMyNCwtMC4yNTU5NDQ5NjcyNjk4OTc0NiwwLjg3MDgwNzg4NjEyMzY1NzJdLCJ0cmFuc2xhdGlvbiI6WzAuMDA0ODE4NDMzODk1NzA3MTMsLTAuMDAzNDQzMTc5NjUyMDk0ODQxLC0wLjAzNTc5ODU1NzEwMjY4MDIwNl19LHsibmFtZSI6InRodW1iLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC4zNDQ5NzE4MzU2MTMyNTA3MywwLjEwODc0ODA0MTA5MzM0OTQ2LC0wLjIwODU4MjE5MjY1OTM3ODA1LDAuOTA4NjU5MzM4OTUxMTEwOF0sInNjYWxlIjpbMSwxLjAwMDAwMDExOTIwOTI4OTYsMV0sInRyYW5zbGF0aW9uIjpbLTAuMDA0NTg1NzU1OTg4OTU1NDk4LC0wLjAyNzM0NzgwODcwMzc4MDE3NCwtMC4wNTc3NTUzNjU5Njc3NTA1NV19LHsibmFtZSI6InRodW1iLXRpcCIsInJvdGF0aW9uIjpbLTAuMzQzNDg1ODkxODE5MDAwMjQsMC4xMTQxNjYzMTkzNzAyNjk3OCwtMC4yMTQ4MzE5NDgyODAzMzQ0NywwLjkwNzEwMDIwMDY1MzA3NjJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAwOTc4NjAwMDQ3NTI4NzQzNywtMC4wMzU5MDI1NTk3NTcyMzI2NjYsLTAuMDY4NzQxNDU1Njc0MTcxNDVdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDgwMjExNzA0OTY5NDA2MTMsLTAuNDU0ODU5MDc3OTMwNDUwNDQsLTAuNTIxOTQ1NzE0OTUwNTYxNSwwLjUzODU4Mzg3NDcwMjQ1MzZdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMjA2MjI1NDg0NjA5NjA0LDAuMDI2NTYyNzI5ODUwNDExNDE1LC0wLjAwMTAwNTU4MjUxMTQyNTAxODNdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTQyNTc5NTkxMjc0MjYxNSwtMC40NjM2OTUwNzkwODgyMTEwNiwtMC41MDI5MzA1ODE1Njk2NzE2LDAuNDg3NDk4ODc5NDMyNjc4Ml0sInRyYW5zbGF0aW9uIjpbMC4wMzE4MDk2MjQyODQ1MDU4NDQsLTAuMDMyNzczMjYzNzUyNDYwNDgsLTAuMDE0MzkzNTA5MzY1NjE4MjI5XX0seyJuYW1lIjoiaW5kZXgtZmluZ2VyLXBoYWxhbngtaW50ZXJtZWRpYXRlIiwicm90YXRpb24iOlstMC41MzcyNzIwMzYwNzU1OTIsLTAuNDg2OTU1NTgzMDk1NTUwNTQsLTAuNTA3NjIwMTU1ODExMzA5OCwwLjQ2NTMzMzE5MzU0MDU3MzFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI4NTc1NjEwMzY5NDQzODkzLC0wLjA3Nzk3OTA1MDU3NjY4Njg2LC0wLjAxMjg2NDc1ODI2MDU0ODExNV19LHsibmFtZSI6ImluZGV4LWZpbmdlci1waGFsYW54LWRpc3RhbCIsInJvdGF0aW9uIjpbLTAuNTA3NTk2NTUyMzcxOTc4OCwtMC41NDIyODYwMzgzOTg3NDI3LC0wLjQ2MzEzMDU2MzQ5NzU0MzMzLDAuNDgzNTA5Nzc4OTc2NDQwNDNdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjYzNTcwNDUzOTcxNjI0MzcsLTAuMTAyMTQ0NTg0MDU5NzE1MjcsLTAuMDExNTM0NDU3MDk0OTY3MzY1XX0seyJuYW1lIjoiaW5kZXgtZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNTEyNTEyMzg1ODQ1MTg0MywtMC41NDc3MDUzNTIzMDYzNjYsLTAuNDU4MDM1MTQxMjI5NjI5NSwwLjQ3NzAyNTk1NTkxNTQ1MTA1XSwic2NhbGUiOlsxLjAwMDAwMDExOTIwOTI4OTYsMSwxXSwidHJhbnNsYXRpb24iOlswLjAyNjk2NjkyOTQzNTcyOTk4LC0wLjExMzY0MTk5MjIxMTM0MTg2LC0wLjAxMDI2Nzg2MjExODc4MDYxM119LHsibmFtZSI6Im1pZGRsZS1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDYyMjYwMjE2NDc0NTMzMSwtMC41MTM2MzUwMzkzMjk1Mjg4LC0wLjU0MTc3NTU4NDIyMDg4NjIsMC40Nzg1MTIxMDgzMjU5NTgyNV0sInNjYWxlIjpbMSwxLjAwMDAwMDExOTIwOTI4OTYsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMzA3MTk3MjQyOTc1MjM1LDAuMDI2NjY5MTIwNDE2MDQ1MTksMC4wMDU3Mjk3MzY3NjAyNTg2NzVdfSx7Im5hbWUiOiJtaWRkbGUtZmluZ2VyLXBoYWxhbngtcHJveGltYWwiLCJyb3RhdGlvbiI6Wy0wLjU0NTIxMjA5MDAxNTQxMTQsLTAuNTAxNDk1OTU3Mzc0NTcyOCwtMC41MDUxNjQ5ODA4ODgzNjY3LDAuNDQyNzc5ODk4NjQzNDkzNjVdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMzY1ODI5MjQ0MjU2MDE5NiwtMC4wMzU4NzExNDgxMDk0MzYwMzUsMC4wMDc0MzEyNjQwMzU0MDM3Mjg1XX0seyJuYW1lIjoibWlkZGxlLWZpbmdlci1waGFsYW54LWludGVybWVkaWF0ZSIsInJvdGF0aW9uIjpbLTAuNTQ3NzM3NTk4NDE5MTg5NSwtMC41MTg2MTQ4ODgxOTEyMjMxLC0wLjQ5NjAxMzc5MDM2OTAzMzgsMC40MzAxMDc1MDQxMjk0MDk4XSwic2NhbGUiOlsxLDEsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMjEwNDY0ODY0OTY5MjUzNSwtMC4wODIzMzk5OTQ2MDkzNTU5MywwLjAxMTc5NzQ2NDQ1MjY4MzkyNl19LHsibmFtZSI6Im1pZGRsZS1maW5nZXItcGhhbGFueC1kaXN0YWwiLCJyb3RhdGlvbiI6Wy0wLjQ4NDE0NTYxMTUyNDU4MTksLTAuNTc4NjUzNDU0NzgwNTc4NiwtMC40NjQwNzM2ODc3OTE4MjQzNCwwLjQ2NDExMDg4MTA5MDE2NDJdLCJzY2FsZSI6WzEuMDAwMDAwMTE5MjA5Mjg5NiwxLDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI5MzMzMzA4MzM5MTE4OTU4LC0wLjEwOTU4MDE0NDI4NjE1NTcsMC4wMTQ4NDMwOTk3NTA1Nzg0MDNdfSx7Im5hbWUiOiJtaWRkbGUtZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNDgwNDEwODczODg5OTIzMSwtMC41NzY0MzM1OTg5OTUyMDg3LC0wLjQ2ODk3MTc4ODg4MzIwOTIzLDAuNDY1ODI3NDY1MDU3MzczMDVdLCJzY2FsZSI6WzEsMC45OTk5OTk5NDAzOTUzNTUyLDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDMwMzYyNjc0OTY2NDU0NTA2LC0wLjEyMTYzMjIxODM2MDkwMDg4LDAuMDE2NDU5NTQ2OTgzMjQyMDM1XX0seyJuYW1lIjoicmluZy1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDcwNzE2OTUzMjc3NTg3OSwtMC41ODU0NDA2MzU2ODExNTIzLC0wLjUzMDY4Mzk5NDI5MzIxMjksMC4zOTI1MDQwMDY2MjQyMjE4XSwic2NhbGUiOlswLjk5OTk5OTc2MTU4MTQyMDksMC45OTk5OTk4MjExODYwNjU3LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDMzMDcxOTcyNDI5NzUyMzUsMC4wMjg3ODQ5NDM3NDQ1NDAyMTUsMC4wMTcyNTQ2OTE1NzA5OTcyMzhdfSx7Im5hbWUiOiJyaW5nLWZpbmdlci1waGFsYW54LXByb3hpbWFsIiwicm90YXRpb24iOlstMC41NTQ1MDA2OTkwNDMyNzM5LC0wLjU1Mzc5NDM4NDAwMjY4NTUsLTAuNDg4MDY2MjU2MDQ2Mjk1MTcsMC4zODQyMjk0MjE2MTU2MDA2XSwidHJhbnNsYXRpb24iOlswLjAzMjU5Njc3ODEyNDU3MDg1LC0wLjAyODkxODMxNjU4NzgwNTc0OCwwLjAyNjYyMjQxMDg2MzYzNzkyNF19LHsibmFtZSI6InJpbmctZmluZ2VyLXBoYWxhbngtaW50ZXJtZWRpYXRlIiwicm90YXRpb24iOlstMC41NDU5OTMyNjg0ODk4Mzc2LC0wLjU3ODYzMTIyMjI0ODA3NzQsLTAuNDkxMjgyMjg0MjU5Nzk2MTQsMC4zNTQ1Njg2OTAwNjE1NjkyXSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMSwwLjk5OTk5OTg4MDc5MDcxMDRdLCJ0cmFuc2xhdGlvbiI6WzAuMDI4MjQxMjczMDE1NzM3NTM0LC0wLjA3MDUzODk3NTI5ODQwNDcsMC4wMzU5MTgyNjkzMDY0MjEyOF19LHsibmFtZSI6InJpbmctZmluZ2VyLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC41MTIyMzk0NTYxNzY3NTc4LC0wLjU3NjU3NDIwNjM1MjIzMzksLTAuNTAzMTE4ODcyNjQyNTE3MSwwLjM4OTkyODY2ODczNzQxMTVdLCJzY2FsZSI6WzEsMS4wMDAwMDAxMTkyMDkyODk2LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI0OTU3NDcwNTk1ODM2NjQsLTAuMDk2MTEyNDA3NzQzOTMwODIsMC4wNDIzNDkzNjA4ODMyMzU5M119LHsibmFtZSI6InJpbmctZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNTEwNjY5MjMxNDE0Nzk0OSwtMC41NzcyNzA3NDYyMzEwNzkxLC0wLjUwNTc3MTEwMDUyMTA4NzYsMC4zODc1MTg5NDIzNTYxMDk2XSwic2NhbGUiOlswLjk5OTk5OTgyMTE4NjA2NTcsMC45OTk5OTk4ODA3OTA3MTA0LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI0MTgzODU0NDYwNzE2MjQ4LC0wLjEwNzc5NjY1NDEwNTE4NjQ2LDAuMDQ0Njc5ODM1NDM4NzI4MzNdfSx7Im5hbWUiOiJwaW5reS1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDU5Mzc0OTM0NDM0ODkwNzUsLTAuNjQyOTY3NzYwNTYyODk2NywtMC41MzQ3NjY2NzQwNDE3NDgsMC4yOTkzMTg4MjAyMzgxMTM0XSwic2NhbGUiOlswLjk5OTk5OTc2MTU4MTQyMDksMC45OTk5OTk4MjExODYwNjU3LDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjk3MDYyNTA4NzYxODgyNzgsMC4wMjE3MDE5MTE0NjQzMzM1MzQsMC4wMzIxNTU3NDEwMDYxMzU5NF19LHsibmFtZSI6InBpbmt5LWZpbmdlci1waGFsYW54LXByb3hpbWFsIiwicm90YXRpb24iOlstMC41MTgwMjgxOTk2NzI2OTksLTAuNTgwNzMyNTgzOTk5NjMzOCwtMC41MjQ1MTgwNzI2MDUxMzMxLDAuMzQ1MzY1NDk0NDg5NjY5OF0sInNjYWxlIjpbMC45OTk5OTk4ODA3OTA3MTA0LDAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6WzAuMDI1NDM0OTAwMDc1MTk3MjIsLTAuMDE4MTIwMzY3MDc5OTczMjIsMC4wNDQyMTEyNjA5NzQ0MDcxOTZdfSx7Im5hbWUiOiJwaW5reS1maW5nZXItcGhhbGFueC1pbnRlcm1lZGlhdGUiLCJyb3RhdGlvbiI6Wy0wLjUxNTk2MjcxOTkxNzI5NzQsLTAuNjI2NDE4NTMwOTQxMDA5NSwtMC40OTk2MzgwNTA3OTQ2MDE0NCwwLjMwMjg5Mjk4Mjk1OTc0NzNdLCJzY2FsZSI6WzEuMDAwMDAwMTE5MjA5Mjg5NiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjEwMDg4Mzc5NjgxMTEwMzgsLTAuMDUxNjI3NDQyMjQwNzE1MDMsMC4wNTE1MjQ2MzkxMjk2Mzg2N119LHsibmFtZSI6InBpbmt5LWZpbmdlci1waGFsYW54LWRpc3RhbCIsInJvdGF0aW9uIjpbLTAuNDg0MzgxMjI4Njg1Mzc5MDMsLTAuNjIxMjEyOTU5Mjg5NTUwOCwtMC41MDk1OTYzNDc4MDg4Mzc5LDAuMzQ2MDkzNzczODQxODU3OV0sInRyYW5zbGF0aW9uIjpbMC4wMTgxNTQyMDk0Nzk2ODk1OTgsLTAuMDcwNjI3NzQxNTE1NjM2NDQsMC4wNTgxMTIwNjI1MTM4MjgyOF19LHsibmFtZSI6InBpbmt5LWZpbmdlci10aXAiLCJyb3RhdGlvbiI6Wy0wLjQ5ODEwNTI1Nzc0OTU1NzUsLTAuNjMxNTkzMDQ4NTcyNTQwMywtMC40OTYzMjM4ODM1MzM0Nzc4LDAuMzI2NTY0MDEzOTU3OTc3M10sInNjYWxlIjpbMSwwLjk5OTk5OTk0MDM5NTM1NTIsMV0sInRyYW5zbGF0aW9uIjpbMC4wMTczNjQ0MjkzMDk5NjQxOCwtMC4wODIxMzE0ODI2NjA3NzA0MiwwLjA2MTA4ODIxOTI4NTAxMTI5XX0seyJtZXNoIjowLCJuYW1lIjoicl9oYW5kTWVzaE5vZGUiLCJza2luIjowfSx7ImNoaWxkcmVuIjpbMjUsMCwxLDIsMyw0LDUsNiw3LDgsOSwxMCwxMSwxMiwxMywxNCwxNSwxNiwxNywxOCwxOSwyMCwyMSwyMiwyMywyNF0sIm5hbWUiOiJBcm1hdHVyZSJ9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoibGFtYmVydDIiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjUsMC41LDAuNSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC41NTI3ODY0MDk4NTQ4ODg5fX1dLCJtZXNoZXMiOlt7Im5hbWUiOiJNZXNoLjAwMSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAsIk5PUk1BTCI6MSwiVEVYQ09PUkRfMCI6MiwiSk9JTlRTXzAiOjMsIldFSUdIVFNfMCI6NH0sImluZGljZXMiOjUsIm1hdGVyaWFsIjowfV19XSwic2tpbnMiOlt7ImludmVyc2VCaW5kTWF0cmljZXMiOjYsImpvaW50cyI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTMsMTQsMTUsMTYsMTcsMTgsMTksMjAsMjEsMjIsMjMsMjRdLCJuYW1lIjoiQXJtYXR1cmUifV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEzNjAsIm1heCI6WzAuMDU4MzgxNDM4MjU1MzEwMDYsMC4wNzgxMzMwNjE1MjgyMDU4NywwLjA2NzQzODY0NzE1MDk5MzM1XSwibWluIjpbLTAuMDE4NjQwNDMyNTA2Nzk5Njk4LC0wLjEzMzkwNzgyNDc1NDcxNDk3LC0wLjA3ODQ2NzMyNDM3NjEwNjI2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEzNjAsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6MTM2MCwidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDNCJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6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sJsvPjecQj4QPEg+R2Y3PgAWOz4DAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAgAAAwAAAAMCAAADAAAAAwIAAAMCAAADAgAAAwIAAAIDAAACAwAAAwAAAAMCAAADAAAAAwAAAAMCAAADAAAAAwIAAAMAAAADAAAAAwIAAAMCAAADAAAAAwAAAAMCAAADAAAAAwAAAAMCAAADAAAAAwIAAAMCAAADAAAAAgMBAAIDAAACAwAAAgMBAAIBAwACAwAAAgMAAAIDAQACAQMAAgMAAAIDAAACAQMAAgMAAAIBAwACAQMAAgMAAAIBAwACAwAAAgMBAAIDAAACAwEAAgMAAAMCAAADAgAAAgMAAAIDAAADAgAAAgMAAAIDAAADAgAAAgMAAAIDAAADAgAAAwIAAAIDAAADAgAAAgMAAAECBQABBQIAAQUCAAEFAgABBQIKAQUKAgEFCgABCgUAAAEAAAABCgAAAQAAAAEKDwABCgAAAQAAAAEAAAABAAAAAQAAAQUAAgEABQIBBQACAQAAABEAAAARAAAAEQAAABEAAAARAAAAEQAAABEQAAAREAAAERIAABESAAAREhAAERAAABESEAAREBIAEgAAABIAAAASAAAAEgAAABIAAAASAAAAERIAABESAAASEQAAERIAABIRAAAREgAAERIQABEQAAASAAAAEgAAABIAAAASAAAAEgAAABIAAAAREAAAERAAABEQAAAREAAAERAAABEQAAAREAAAERAAABIAAAASEQAAEgAAABIRAAASAAAAEgAAABIAAAASEQAAEgAAABIRAAASAAAAEhEAABIRAAASAAAAEhEAABIAAAAREAAAERAAABARCwAQEQAAERAAABARAAAREAAAERAAABARAAAQEQAAERAAABARAAAREAAAEBEAABEQAAAQEQsAERAAABARCwAREgAAEhEAABESAAAREgAAERIAABIRAAASEQAAERIAABESAAAREgAAERIAABESAAAREgAAERIAABIRAAASEQAAEhEAABESAAAREgAAERIAABESAAAREgAAFhcVABYXFQAWFRcAFhUXABYXFQAWFRcAFhcVABYXFQAWFwAAFhcAABYXAAAWFxUAFhcAABYXAAAWFxUAFwAAABcAAAAXAAAAFwAAABcAAAAXAAAAFxYAABcWAAAXFgAAFxYAABYXFQAWFRcAFhUXABcWAAAXAAAAFxYAABcAAAAXAAAAFwAAABcAAAAXAAAAFwAAABcAAAAXAAAAFwAAABYXFQAWFRcAFhUXABYVFwAXFgAAFxYAABcWAAAXAAAAFxYAABcAAAAXFgAAFxYAABcAAAAXFgAAFwAAABYVFwAWFRcAFhUXABYVFwAWFRcAFhUXABYVAAAWFRcAFhUXABYVAAAWFQAAFhUAABYVFwAWFRcAFhUAABYVAAAWFQAAFhUAABYVAAAWFxUAFhcAABcWAAAXFgAAFhcVABYXAAAXFgAAFhcAABcWAAAXFgAAFhcAABcWAAAXFgAAFxYAABYXAAAIAAAACAAAAAgAAAAIAAAACAAAAAgAAAAIBwAACAcAAAgHAAAIBwAACAAAAAgAAAAIAAAACAAAAAgAAAAIAAAACAcAAAgHAAAIAAAACAAAAAgHAAAIBwAACAAAAAgAAAAIAAAACAcAAAgHAAAIAAAACAAAAAgHAAAIAAAABwYAAAcGAAAHBggABwYIAAcGCAAHBggABwYIAAcGCAAHBgAABwYIAAYLBQAGBQsABgsFBwYLBwUGCwUABgsFBwYLBQoGCwUABgsAAAYLBQcGBQcABgUHAAYFBwAGAAAABgUAAAYFBwAGBwALBgULAAYHAAAGBwAABwYAAAYHAAAHBgAABgcAAAcGAAAGBwAABwYAAAYHAAAGBwAABgcAAAcGAAAHCAYACAcAAAcIBgAIBwAACAcAAAgHAAAIBwAABwgGAAcIBgAIBwAABwgGAAgHAAAIBwAACAcAAAgHAAAIBwAACAcAAAgHAAAHCAAABwgAAAcIBgAGBwsABgcAAAYHCwAGBwAABgcLAAYHAAAGBwAABgcAAAYHAAAMCw0ADA0LAAwLDQAMCw0ADAsNAAwLDQANAAAADQAAAA0AAAANAAAADQAAAA0AAAAMDQsADAsNAAwNCwAMCw0ADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQwAAA0MAAANDAAADQwAAAwNAAAMDQAADA0AAAwNAAANAAAADQAAAA0MAAANAAAADQwAAA0AAAANAAAADQAAAA0AAAANAAAADQwAAA0MAAANAAAADQwAAAwLDQALDAAADAsAAAsMAAALDBAACwwQAAsMEAALDAAADQwAAA0MAAANDAAADA0AAAwNAAAMDQsADA0LAA0MAAANDAAADQwAAAoLAAAKCxAACgsQAAoLEAAKDwsQCg8LEAoLAAAKCwAACgAAAAoFAAAKAAAACgUAAA8QAAAPEAAADwoQCw8KEAsPFBAVDxQQFQ8QCwAPChALFA8QFRQPFRAUDxAVFA8QFRALDwoQCw8AEAsKDxALDwoGCwUKBgsFCgYLCgUGCwUKFRAUDxUQDxQQFQ8UEBUPFBALDxUQFRQPEAsPFQYFCwoGBQsKBgUAAAYFAAAGBQAABgULAAYFAAAGBQsABgULCgYLBQoGCwoFBgsKBQsGCgULBgoFCgsFBgUGCgsQCw8AEAsPABAPCwAQAAAAEAsRDxAPCgsKEAsPEBUPABAVDwAQABEAEBQRABUPFBAVEA8UFRAPFBUQFA8VDxQQDxUQFAEAAAABAAIAAQAAAAEAAAABAAAAAQAAAAEFAAABAAAAAQAKBQEACgUBAAoAAQAAAAEAAAABAAAAAAEKAAEAAAABAAAAAQAAAAEAAAACAwAAAAEAAAABAAAAAQAAAAEAAAsKEAYLChAGCwoGBQoLBQYKAQUQCgUBCwoFARAKBQELCg8BBQoPFAEKAQ8FCg8BFAoBDwUBCgUAAQoPBRQVEAAUFRAAFBUQABQVEAAUDxUQFBUPEA8UEBUUDxUQDxQQChQPFRAPChAUDwoQFAoPEAsKDxALCgsQDwoLBQYKCwUPDwoUEAoPEAEPChQQCg8QFQ8UChUPFAoVFA8VEBQPFRAUFQAAFA8VEBQVEAAUDxUQFAAAABQVAAAKDwEFCg8LEAoLDxADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAgAAAgEDAAIBAwACAwAAAgMAAAMCAAADAgAAAgMAAAMCAAACAwAAAwIAAAMCAAADAgAAAQAKBQEACg8BAAoPAQUCCgEFAgABBQIAAQUCAAIDAAACAwAABgULCgYLBQoLEAoPCxAKDwsKBhALCgYQEBUPFBAPCxUVEBQPFRQQABUUFgAVFBAAFRQAAAUGAQAFBgEABQYKCwUGCwABBQIAAQUAAgUBAgYFAQYCBQECBgUBAgYFAQIGBQECAAUBAgABBQIABQECAAUBAAAFAQIABQECBgUBBgAFBgEABQEGAAUBAgAFAQIABQECAAUBBgAFBgELBQEAAAUBAAADAgAAAwAAAAIDAQADAgAAAwIAAAIDAAADAgAAAQUKAgEKBQABCgAFAQAFCgMAAAADAAAAAwAAAAEKBQAFAQAAAAEAAAABAAABAAAAAAEAAAABAAAFAQAKAAUBCgABAAAFCgABBQAKAQAKAAAVFA8QFRQPEBQAAAAUAAAAFAAAABQAAAAUAAAAFBAVABQAAAAUEAAAFBUAABQVEAAVFBAAFRQQABUUDwAVFBYAFBUQABQVEAAUAAAAFAAAABQVAAAUFQAAFBUAABQVAAAUFQAAFAAAABQAAAAUAAAAAQoPAAEKDwAUAAAAFAAAABQAAAAUAAAAFAAAABQAAAAUAAAAABQAABQAAAAUAA8BDxQKABQPAAEUAA8BABQBDwAKDwEUAAAAFAAAABQAAAAADwAAAAAAAAAPFAEADwEAAA8AAAAUDwAADwAAABQPAAAUAAAAFAAAFAAAAAAUAAAUAAAAABQAAAABAAAAAQAAAAEAAAAUDwEAFA8BFAAAABQAAAAUAA8AABQPABQAAAAUAA8BFAAAAA8UEBUPFBAVDwoQCw8KEAsKBQsGCgULAA8KEAsPChALDxQQFRQPEBUPCgAQDwoAAA8KABAPCgAAFA8AEBQPAAAUDxAAFA8AABAPCxUPEAsAEA8VAA8QFRQKCwYQCgULBgoAAAAKAAsACgAAAAoAAAAPCgAADwAKAA8AFAAPAAAACg8AAAoPAAsPCgAADxQAAA8AEAAPFAAADxQAEBQPAAAUDwAAFA8AABQADwAUDwAACgsQBgoLEA8LChAGCxAKDwoLEAYKDwsQBQoGCwUKAQYFCgEABQoBAAUBCgAFCgABBQoAAAUKCwAPEBUADxAUFRUUFgAVFBAWFRQWABUUAAAVFAAAFRQAABUUDwAVFBAAFRAUDxUQDxQVFBAPEAsPABALDwAQCxEPEAsRDxAVDwAQERUUEBELFRALDwAQCxEPEBUPFBUWEAAVFgAAFRYUABUWFAAVFhAAFRYQABUWEAAVFhAAFRAWDwYHCwAGBwsABgcLAAYHCwAGBwAABgcAAAYHAAAGBwAACwwQBgsGEAoLEA8ACxAAAAsMEAALDBAACxAAAAsQCgwLCgwACwwAAAsMCgYLDAAACwYFDAsMBgALDAYACwYKABAUEQACAQAAAgEUAAIBAAACAQAAAgEAAAIBAAACAQAAAgEAAAIBAAACAQUAAgEAAAIBAAACAQUAAgEAAAsQAAALEAAACxAPBgsGChALBgoACwYFDAsKBhALBgoQCwYKDAsGCgALEAAACxAPDAsQAAALChAGDAsAAAwLAAAMCwAACwwAAAsMAAALDAAADA0LAAwNAAAMDQsADA0AAAwNCwAMDQAADAsAAAwLAAAMCwAADAsAAAsMAAALDAAADAsAAAwLDQALDAAADAsAAAsMAAAMDQAADA0AAAwNAAAMDQsACwwAAAsMAAALDAAACwwAAAsMAAALDAAACwwAAAYHCwAHCAYABwgGAAcIBgAHCAYABwgGAAcIBgAHBggABwgGAAcGCAAHBggABwYIABARFQAQEQsAEBEVABARAAAQERUAEBEAABARCwAQEQsAEBELAAwNCwAMDQsADA0LABEQAAAVFgAAFRYAABUWAAAVFgAAFRYAABUWAAAVFhAAFRYQABUWEAAUDxAAFAAPAAAPFAAUDxUQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAA8AAAAUAAAAFAAAAAAAAAAPAAAAAAAAAQIFAAECAAABAgUAAgEAAAIBBQACAQUAAgEFAAIBBQACAQAAAQIUAAECAAACAQAAAQIAAAIBAAABAgAAAgEAAAECAAACAQAAAgEAAAECAAABAgAAAQIFAAECABQBAAIAAQACAAEAAgABAAIAAQACAAEFAgABAgUAAgEFAAIBBQACAQUAAgEFAAECBQABBQIAAQIFAAIBBQAUFRAAFBUQABQVEAAUFRAAFBUQABQVDxAUFRAPFA8VEA8QFBUUFRAPDxAVFA8QChUQDwsVCg8QCxAPCgsKCxAPCgsQDwsKEA8LChAPFBUQABQPAAEUDwAAFA8BAA8UCgEKDwUBCgUPAQoFCwEKBQsPCgULBgoPCxAFBgEABQYBAAUGAQAREBIAERIQABIRAAAREhAAEhEAABIAAAAREAAAERAAABIAAAASEQAAERAAABARCwASEQAAFhcVABcWAAAXAAAAFhcVABYXFQAWFxUAFhUXABcAAAAXFgAAFhUXABYVAAAXFgAAFxYAAAgHAAAIBwAACAcAAAgAAAAHCAYABwgGAAcGCAAIAAAABgUHAAcGCAAGBwAABwgAAAgHAAAIBwAACAcAAAwNCwAMCw0ADQwAAA0MAAAMDQsADQAAAA0MAAAMCw0ADAsNAAsMBgALDAAADA0AAAwNAAANDAAADQwAAA8UEBUKDwsQCgULABQPEBUQCw8KEAsKDxALDwABAgUAFAAAABQVAAABAgAAAQACABUUEAAGBQoABgUKAQUBBgIFAQIGBQEGAAUBAgAFAQIABQECBgECBQABAAIFABQAAAAUAAAAAAAAABQAAAAAAAAUAAAAFAAAABQPEBUPChALFRAPFBUQFA8VFhQAFRYQAAYHAAALBgoFCwwAAAYHAAAHBggABwgGAAAAAAAAAAAAAAAAAAAAAAABAAAAFBUAABQVEAAFAQIABQECABUUEA8VFBAAEA8LFRAPFRQVEBQPEAsKDwsKBgULChAGCwoQDwsKBgUQCw8KCxAKDxALCg8FBgEABQYLABQVEAAUFQAADwoQCw8KEAsPFBUQFA8VEAoFCwYFCgYLCg8LEAoLEAYPEAsVDxAVFBQVDxAFBgoLBgULCgYFCwoGBQsKBgUKCwYFCgsGCwUKBQEGAgUBCgIFAQIKBQEKAgUGCwoFBgoLBgULCgUGCgsFBgoLBQYKCwYFCwoGBQsKBQEKBgUBCgYFBgECBQYBAAUBBgoFCgEGBQoGAQUGCgEFBgEKBQYBAgUBBgIBBQIKAgMAAAIDAAACAQUAAgEFAAEACgABAgAAAAAAAAAAAAAAFAAAFAAPARQAAAAAAAAAAAAAAAECAAABAgUAEBELABUWEAAFBgoABQYKCwoFAAAPFAAABQYKCwUKBgsFCgYLBQoLBgsGCgULBgoFCwYKBQsFCgYFCgsGBQoGCwUKBgsFCgEGBQoBBgUBCgIBBQoCAQUCCgECBQAFAQIABQYBAAAAAAAPCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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awCLAHUAcwCMAIwAcwCNAHMAbwCNAI0AbwCOAG8AbgCOAI4AbgCPAIMAkABuAG4AkACPAGoAigBtAG0AigCRAJIAkwCUAJQAkwCVAJMAkgCWAJYAkgCXAJgAmQCaAJoAmQCbAJoAmwCcAJwAmwCdAJ4AnwCgAKAAnwChAJ4AmQCfAJ8AmQCYAKIAowCkAKQAowClAKYApwCjAKMApwClAKgAqQCqAKoAqQCrAKwArQCpAKkArQCrAK4ArwCsAKwArwCtALAAsQCuAK4AsQCvALIAogCzALMAogCkAIcAoQCGAIYAoQCfAJwAiQCaAJoAiQCIAJ8AmACGAIYAmACEAJoAiACYAJgAiACEAHYAkgB3AHcAkgCUAJIAdgCXAJcAdgB6AIEAtACAAIAAtAC1AHEAcgC2ALYAcgB9ALcAuAC5ALkAuAC6AHAAuwCCAIIAuwC8AGkAaAC9AL0AaAC+AGwAvwBoAGgAvwC+AHEAtgBwAHAAtgC7ALQAtwC1ALUAtwC5AMAAwQDCAMIAwQDDAMMAwQDEAMQAwQDFAL4AwQC9AL0AwQDAAMUAwQC/AL8AwQC+ALQAgQC2ALYAgQC7ALYAfQC0ALQAfQC3AH0AfAC3ALcAfAC4ALwAuwB/AH8AuwCBAMYAxQDHAMcAxQC/AMgAyQDAAMAAyQC9AMoAywDMAMwAywDNAM4AygDPAM8AygDMANAA0QDSANIA0QDTAMoA1ADLAMsA1ADVAMoAzgDUANQAzgDWANIA1wDQANAA1wDYANkA2gDbANsA2gDcAN0A2QDeAN4A2QDbAN8A4ADhAOEA4ADiAOMA5ADYANgA5ADlAOYA5wDoAOgA5wDpAOoA6wDsAOwA6wDtAOoA7gDrAOsA7gDvAOcA5gDwAPAA5gDgAOAA3wDwAPAA3wDxAPIA0QDzAPMA0QD0ANEA0AD0APQA0AD1ANgA5QDQANAA5QD1APYA9wDiAOIA9wD4APkA+gD7APsA+gD8APoA+QD9AP0A+QD+AOgA6QD/AP8A6QAAAc0AAQHMAMwAAQECAQMBAQEEAQQBAQHNAPMA9AAFAQUB9AAGAfQA9QAGAQYB9QAHAfUA5QAHAQcB5QAIAeUA5AAIAQgB5AAJAcwAAgHPAM8AAgEKAe0AAAHsAOwAAAHpAO8A7gDxAPEA7gDwAOkA5wDsAOwA5wDqAPAA7gDnAOcA7gDqANkA+QDaANoA+QD7AP4A+QDdAN0A+QDZAAIBAQELAQsBAQEMAQEBAwEMAQwBAwENAQUBBgEOAQ4BBgEPAQ8BBgEQARABBgEHARABBwERAREBBwEIAREBCAESARIBCAEJAQoBAgETARMBAgELAeMA2AAUARQB2ADXANcA0gAVARUB0gD3ABYBFwH6APoAFwH8ABgB0wDyAPIA0wDRANQAGQHVANUAGQEaARsBGQHWANYAGQHUABYBHAEZARkBHAEaARcBFgEbARsBFgEZAR0BHgEfAR8BHgEVAeEA4gAgASAB4gD4APcA9gAVARUB9gAfAdMA+ADSANIA+AD3ABgBIAHTANMAIAH4ABUBHgHXANcAHgEUASEBFwEiASIBFwEbAeAA5gDiAOIA5gD2APoA/QAWARYB/QAcAf8AHQHoAOgAHQEfAeYA6AD2APYA6AAfASMBJAElASUBJAEmASMBJQEnAScBJQEoASkBKgErASsBKgEsAS0BLgEvAS8BLgEwAS0BMQEuAS4BMQEyASsBMwEpASkBMwE0ATUBNgEzATMBNgE3ATgBOQE6AToBOQE7ATkBOAE8ATwBOAE9AT4BNQErASsBNQEzAT4BKwE/AT8BKwEsATcBNgFAAUABNgFBAUIBQwFEAUQBQwFFAUYBRwFIAUgBRwFJAUMBSgFFAUUBSgFLATABQQEvAS8BQQE2ATIBMQE/AT8BMQE+ATYBNQEvAS8BNQEtAT4BMQE1ATUBMQEtASMBOAEkASQBOAE6AT0BOAEnAScBOAEjAUwBTQFOAU4BTQFPAVABTAFRAVEBTAFOAVIBUwFUAVQBUwFVAVYBVwFYAVgBVwFZAVoBVgFbAVsBVgFYAU8BTQFcAVwBTQFdAUIBXgFDAUMBXgFfAWABYQFCAUIBYQFeAWIBYwFkAWQBYwFlAWIBZgFjAWMBZgFnAWYBRwFnAWcBRwFoAUcBRgFoAWgBRgFpAUoBQwFqAWoBQwFfAWsBbAFtAW0BbAFuATQBbAEpASkBbAFvAXABcQFyAXIBcQFzAXQBcAF1AXUBcAFyAXEBcAF2AXYBcAF3AXABdAF3AXcBdAF4AXkBegF7AXsBegFuAW8BfAEpASkBfAEqAXsBbgE0ATQBbgFsAW8BbAF9AX0BbAFrAXwBbwF+AX4BbwF9AW0BbgF/AX8BbgF6AYABgQFeAV4BgQFfAWEBggFeAV4BggGAAYMBhAFjAWMBhAFlAYUBgwFnAWcBgwFjAYYBhQFoAWgBhQFnAYcBhgFpAWkBhgFoAYEBiAFfAV8BiAFqAXYBdwE8ATwBdwE5ATsBOQF4AXgBOQF3AXsBNwF5AXkBNwFAAXsBNAE3ATcBNAEzAYkBigGLAYsBigGMAY0BiQGOAY4BiQGLAY8BkAGRAZEBkAGSAY8BkQGTAZMBkQGUAZUBlgGXAZcBlgGYAZkBmgGbAZsBmgGcAZkBnQGaAZoBnQGeAZ8BoAGhAaEBoAGiAaMBpAGlAaUBpAGmAacBqAGgAaABqAGpAaoBqwGsAawBqwGtAa0BqwGuAa4BqwGvAbABpwGfAZ8BpwGgAbABnwGxAbEBnwGyAagBswGpAakBswG0AbUBtgG3AbcBtgG4AZsBnAGoAagBnAGzAZ4BnQGxAbEBnQGwAagBpwGbAZsBpwGZAbABnQGnAacBnQGZAasBqgGPAY8BqgGQAasBjwGvAa8BjwGTAbkBugG7AbsBugG8Ab0BsgGhAaEBsgGfAb4BvwGtAa0BvwGsAcABwQHCAcIBwQHDAa4BxAGtAa0BxAG+AakBtAHFAcUBtAHGAaABqQGiAaIBqQHFAccByAHJAckByAHKAcgBywHKAcoBywHMAcgBxwHNAc0BxwHOAc8B0AHRAdEB0AHSAdMB1AHVAdUB1AHWAdQB0wHXAdcB0wHYAdkB0wHaAdoB0wHVAdsB3AHdAd0B3AHeAd8B4AHhAeEB4AHiAVAB4wFMAUwB4wHkAeUB5gHjAeMB5gHkAecB6AHpAekB6AHqAeoB6wHsAewB6wHtAe4BTQHkAeQBTQFMAV0BTQHvAe8BTQHuAV0B8AHxAfEB8AHyAfMBVgH0AfQBVgFaAVcBVgH1AfUBVgHzAVIBVwH2AfYBVwH1AVMBUgH3AfcBUgH2AfgB+QH6AfoB+QH7AfsB+QH8AfwB+QH9Ad8B/gHgAeAB/gH/AQACAQL+Af4BAQICAgMC3wEEAgQC3wHhAQUCBgIHAgcCBgIIAgkCCgILAgsCCgIMAg0CCQIOAg4CCQILAg8CZwAQAhACZwBlABECYAASAhICYABiABMCDwIUAhQCDwIQAmYAZwAVAhUCZwAWAmcADwIWAhYCDwIRAg8CEwIRAhECEwJgAFkAWgAXAhcCWgAYAhkCGgIbAhsCGgIcAhoCGQJcAFwAGQIdAh4CHAIfAh8CHAIaAhQCIAITAhMCIAIhAmEAYAAhAiECYAATAlwAWwAaAhoCWwAfAjcAIgI4ADgAIgJGABgANAAzADQAGAAXAD0AUgA/AD8AUgBQADQAFwA3ADcAFwAiAk0AMAAvADAATQBMABUAIgIUABQAIgIXAEUARwBEAEQARwBGACICFQBGAEYAFQBEACMCJAIlAiUCJAImAiUCJgJjAGMAJgJiACcCKAIpAikCKAIqAisCLAItAi0CLAIuAi8CMAIxAjECMAIyAisCMwI0AjQCMwI1AjYCNwI4AjgCNwI5AjgCOgI2AjYCOgI7AjwCPQI+Aj4CPQI/Aj4CQAI8AjwCQAJBAkACQgJBAkECQgJDAioCRAJFAkUCRAJGAkcCSAJJAkkCSAJKAksCRwJMAkwCRwJJAkwCTQJLAksCTQJOAk8CUAJRAlECUAJSAlMCTwJUAlQCTwJRAi0CVQIrAisCVQIzAlYCRgJXAlcCRgJEAlgCWQIEAAQAWQICAFoCAABZAlkCAAACAFsCXAJdAl0CXAJeAl8CYAJhAmECYAJiAgAAWgJbAlsCWgJcAmMCJABkAmQCJAAmAGUCZgJnAmcCZgJoAl0CXgJpAmkCXgJqAh0CawJsAmwCawJtAm4CbwJwAnACbwJxAnICYQJzAnMCYQJiAnQC7gF1AnUC7gHkAXYCdwJ4AngCdwJ5AnoCewLqAeoBewLrAXwCegLoAegBegLqAX0CfgJ/An8CfgKAAoEC8gGCAoIC8gHwAfUB8wGDAoMC8wGEAoUCZACGAoYCZABmAIcCiAKJAokCiAKKAosChwKMAowChwKJAo0CiwKOAo4CiwKMAo8CkAKRApECkAKSApMCkAKUApQCkAKVApACjwKVApUCjwKWApcClgKYApgClgKPApkCmgKVApUCmgKUApsCmQKWApYCmQKVApwCmwKXApcCmwKWAiMAIQCdAp0CIQCeAkIAQwCfAp8CQwBJAKACIgChAqECIgAjAEEAogJDAEMAogJKAGoCcgJpAmkCcgJzAqMCSAChAqECSABKAKECIwCjAqMCIwCdAlgApAKlAqUCWgBYAKUCpgJaAFoApgIYAhcCpwJZAFkApwJWAKECSgCgAqACSgCiAqgCqQIhACEAqQKeAiAAqgIhACEAqgKoAqsCNAKkAqQCNAKlAjQCNQKlAqUCNQKmAhUCrAJmAGYArAKGAhICYgCtAq0CYgAmAq0CJgKuAq4CJgIkAhICrwIRAhECrwIWAq0CsAISAhICsAKvArACrQKxArECrQKuAhUCFgKyArICFgKvArACswKvAq8CswKyArMCsAK0ArQCsAKxArUCsgK2ArYCsgKzArYCswK3ArcCswK0ArgCuQINAg0CuQIJAroCuwK8ArwCuwK9Ar4CvwLAAsACvwLBAsICwwK+Ar4CwwK/AsQCxQLGAsYCxQLHAsgCyQLCAsICyQLDArsCygK9Ar0CygLLAswCvgLNAs0CvgLAAr4CzALCAsICzALOAs8COQLQAtACOQI3ArsCugLRAtECugLSAsoCuwLTAtMCuwLRAjECMgLUAtQCMgLVAtYC1wLYAtgC1wLZAtcC2gLZAtkC2gLbAtEC0gLcAtwC0gLdAtMC0QLeAt4C0QLcAt8C1QLgAuAC1QIyAuAC4QLfAt8C4QLiAuMC5AJeAF4AbALjAtgC2QLlAuUC2QLmAucC5gLbAtsC5gLZAugC6QLqAuoC6QLrAuwC7QLuAu4C7QLvAvAC8QLvAu8C8QLuAvIC8wL0AvQC8wL1Al8A9gL3AvcC9gL4AvkC5AL6AvoC5ALjAuoC6wL5AvkC6wLkAvIC+wLcAtwC+wLeAvAC7wL8AvwC7wL9Av4C/QLtAu0C/QLvAv0C/gL/Av8C/gIAA/wC/QIBAwED/QL/AgIDAwPeAd4BAwPdAQQDBQPWAdYBBQPVAckBBgPHAccBBgMHA9YBCAMEAwQDCAMJAwoDAgMLAwsDAgPeAQwDDQMOAw4DDQMPAxADEQMSAxIDEQMTAxQDFQMWAxYDFQMXAxUDFAMDAgMCFAPfARgDGQPJAckBGQMGA9EBGgPPAc8BGgMbAxwDHQPRAdEBHQMaAx4DHwMgAyADHwMhAxoDIgMbAxsDIgMjAx0DJAMaAxoDJAMiAw8DHgMlAyUDHgMgAw4DDwMmAyYDDwMlAycDKAMlAyUDKAMmAxEDKQMTAxMDKQMqAxMDKgMrAysDKgMsAxIDEwMtAy0DEwMrAy4DLwMwAzADLwMxA/sB/AEwAzAD/AEuAzIDGAPKAcoBGAPJAcoBzAEyAzIDzAEzAzQDmgI1AzUDmgKZAjYDNQObApsCNQOZAjcDNgOcApwCNgObArICOAMVAhUCOAOsArICtQI4AzgDtQI5AzcDOgM2AzYDOgM7AzwD1AE9Az0D1AHXAdQBPAPWAdYBPAMIA34CfQI+Az4DfQI/A0ADfgJBA0EDfgI+A8YCxwJCA0IDxwJDA0QDuQJCA0IDuQLGAkUDCQJEA0QDCQK5AgkCRQMKAgoCRQNGA0cDfQJIA0gDfQJ/AkkDSgNLA0sDSgNMA00D6QHsAewB6QHqAewB7QFOA04D7QFPA+0BSQNPA08DSQNLA+sBUAPtAe0BUANJAwACFAMFAgUCFAMWA/4BAgL/Af8BAgJRA/4B3wEAAgAC3wEUAwUCBwIAAgACBwIBAgYCBQJSA1IDBQIWA1MDVAM/Az8DVAM+A1UDVgNDA0MDVgNCA0IDVgNEA0QDVgNXA0QDVwNFA0UDVwNYA0UDWANGA0YDWANZA1oDUwNbA1sDUwM/A08BXANOAU4BXANdA14DXwNVAVUBXwNUAV8DYANUAVQBYANZAWADYQNZAVkBYQNYAWEDYgNYAVgBYgNbAVwDTwFjA2MDTwFcAWQDuQFlA2UDuQFmA7kBuwFmA2YDuwFnA2gDaQNqA2oDaQNrA2sDaQNsA2wDaQNtA2wDbQNuA24DbQNvA24DbwNwA3ADbwNxA3IDZANzA3MDZANlA+wBTgNNA00DTgN0AzEAdQN2A3UDMQAuADUAdwN4A3cDNQAyADIAeQN3A3kDMgA2ADYAegN5A3oDNgA5AHoDOQB7A3sDOQA7AHwDPAB9A30DPAA+AEIAfgNAAEAAfgN/A30DPgCAA4ADPgBgAn4DQgCBA4EDQgCfAoADYAKCA4IDYAJfAoMDhAOFA4UDhAN2AoYDhwNzA3MDhwOIA4kDZQOFA4UDZQNmA3gCiQN2AnYCiQOFA3gCigOJA4kDigOGA4kDhgNlA2UDhgNzA4sDbgOMA4wDbgNwA/sBiwP6AfoBiwOMA40DjgOPA48DjgMxA2oDawONA40DawOOA2wDkANrA2sDkAOOA5ADMAOOA44DMAMxA5ADbAOLA4sDbANuAzADkAP7AfsBkAOLA5EDkgOMAYwBkgOLAZIDkwOLAYsBkwOOAZIDkQOUA5QDkQOVA5MDkgOWA5YDkgOUA5cDmAOZA5kDmAOaA5cDmwOYA5gDmwOcA50DngOfA58DngOgA50DnwO3AbcBnwOYAZ4DnQOhA6EDnQOiA7cBuAGdA50DuAGiA7cBmAG1AbUBmAGWAZ4DowOgA6ADowOkA6UDlQOmA6YDlQORA6MDngOnA6cDngOhA8ABwgGkAaQBwgGmAaMBpQGoA6gDpQGpA6oDnAOrA6sDnAObA6wDugFkA2QDugG5AWgDrQNpA2kDrQOuA64DrwNpA2kDrwNtA20DrwNvA28DrwOwA28DsANxA3EDsAOxA7IDrANyA3IDrANkA10DgAGzA7MDgAGCAbQDtQNrAWsBtQN9AbUDtgN9AX0BtgN+AXIBcwG3A7cDcwG4A3UBcgG5A7kDcgG3A7oDtANtAW0BtANrAX8BuwNtAW0BuwO6A7UDtAO8A7wDtAO9A7wDvgO1A7UDvgO2A0QBRQG4A7gDRQG3A0UBSwG3A7cDSwG5A70DtANJAUkBtAO6A7oDuwNJAUkBuwNIAb0DSQFmAWYBSQFHAb4DvANkAWQBvANiAbwDvQNiAWIBvQNmAb8DwAOlAKUAwAOkAKcAwQOlAKUAwQO/A8IDwwOrAKsAwwOqAK0AxAOrAKsAxAPCA68AxQOtAK0AxQPEA8UDrwDGA8YDrwCxAMADxwOkAKQAxwOzAKUBpgHIA8gDpgHJA8gDygOlAaUBygOpA4kBlwOKAYoBlwOZA4kBjQGXA5cDjQGbA8kDpgGXAZcBpgHCAckDlwGfA58DlwGYAaADpAPIA8gDpAPKA8gDyQOgA6ADyQOfA8IBwwGXAZcBwwGVAYoAiwCiAKIAiwCjAIsAywOjAKMAywOmAIwAjQCoAKgAjQCpAI0AjgCpAKkAjgCsAKwAjgCuAK4AjgCPAK4AjwCwALAAjwCQAJEAigCyALIAigCiAJkAtQCbAJsAtQC5AMIAwwCWAJYAwwCTAJMAwwCVAJUAwwDEAJsAuQCdAJ0AuQC6AKAAfgCeAJ4AfgCAAJ4AgACZAJkAgAC1AMwDzQMMAQwBzQMLAc4DzAMNAQ0BzAMMAc8D0AMPAQ8B0AMOAdEDzwMQARABzwMPAdID0QMRAREB0QMQAdMD0gMSARIB0gMRAc0D1AMLAQsB1AMTAdsBvwLcAdwBvwLDAr8C2wHBAsEC2wHVAysDugItAy0DugK8AiwD0gIrAysD0gK6At0C0gLWA9YD0gIsAyoD1wMsAywD1wPWA9wB2APeAd4B2AMLA9kD2gPbA9sD2gPcA9oD3QPcA9wD3QPeA90D3wPeA94D3wPgA98D4QPgA+AD4QPiA+MD5APlA+UD5APmA+cD6APjA+MD6APkA+kD6APqA+oD6APnA+sD7APtA+0D7APuA+8D8APxA/ED8APyA/MD9AP1A/UD9AP2A/cD+APcA9wD+APbA/kD9wPeA94D9wPcA/oD+QPgA+AD+QPeA/sD+gPiA+ID+gPgA+UD/APjA+MD/AP9A/0D/gPjA+MD/gPnA/4D/wPnA+cD/wPqA+ID6gP7A/sD6gP/A+0D7gMABAAE7gMBBPEDAgTvA+8DAgQDBPUDBATzA/MDBAQFBPMDBQQGBAYEBQQHBAgECQQKBAoECQQLBAwEDQQjAiMCDQQkAvgD9wMMBAwE9wMNBA0EDgQkAiQCDgSuAvcD+QMNBA0E+QMOBPkD+gMOBA4E+gMPBA4EDwSuAq4CDwSxAvoD+wMPBA8E+wMQBA8EEASxArECEAS0Ah8DEQQhAyEDEQQSBBEE/QMSBBIE/QP8AxMEEQQUBBQEEQQfA/4D/QMTBBME/QMRBBUEEwS3ArcCEwQUBP8D/gMVBBUE/gMTBLcCtAIVBBUEtAIQBPsD/wMQBBAE/wMVBPgC9gIWBBYE9gIXBAAEAQQXBBcEAQQWBOgCGATpAukCGAQZBBgEAwQZBBkEAwQCBO4CGgTsAuwCGgQbBBoEBQQbBBsEBQQEBPECHATuAu4CHAQaBAUEGgQHBAcEGgQcBPMCHQT1AvUCHQQeBAoEHwQIBAgEHwQgBB8E1gMgBCAE1gPXAyEEIgQjBCMEIgQkBCUEdgN1A3YDJQQmBH4DJAR/A38DJAQiBCQEfgMnBCcEfgOBAygEKQQqBCoEKQQrBCkELAQrBCsELAQtBCwELgQtBC0ELgQvBC4EMAQvBC8EMAQxBDIEMwQ0BDQEMwQ1BCwEdwN5A3cDLAQpBC4EeQN6A3kDLgQsBDAEegN7A3oDMAQuBDMEfAN9A3wDMwQyBCkEeAN3A3gDKQQoBCoEKwQ2BDYEKwQ3BCsELQQ3BDcELQQ4BC0ELwQ4BDgELwQ5BC8EMQQ5BDkEMQQ6BDQENQQ7BDsENQQ8BD0EIQRVAFUAIQQjBCMEJAQ+BD4EJAQnBD8EQARBBEEEQARCBEMEKgREBEQEKgQ2BCUERQQmBCYERQRGBMICzgLIAsgCzgJHBEgESQRKBEoESQRLBEkETARLBEsETARNBE4ETwRQBFAETwRRBE8EUgRRBFEEUgRTBFIEVARTBFMEVARVBFYEVwRYBFgEVwRZBDcCNgJIBEgENgJJBEwESQQ7AjsCSQQ2Aj0CPAJOBE4EPAJPBFIETwRBAkECTwQ8AlQEUgRDAkMCUgRBAlcEKAJZBFkEKAInAlcCRAJWBFYERAJXBEgEWgQ3AjcCWgTQAtgCWwTWAtYCWwRcBCoCKAJEAkQCKAJXBOEC4AJdBF0E4AJeBEgCRwIvAi8CRwIwAlACTwJcBFwETwLWAk8CUwLWAtYCUwLXAlUCLQJfBF8ELQJgBC0CLgJgBGAELgJhBDACXgQyAjICXgTgAl0EXgROAk4CXgRLAmAEYQRiBGIEYQRjBGQEYgRWAlYCYgRGAl8EYARkBGQEYARiBEkCSgJAAkACSgJCAkwCSQI+Aj4CSQJAAk0CTAI/Aj8CTAI+AlECUgI4AjgCUgI6AjgCOQJRAlECOQJUAkUCRgJjBGMERgJiBIECggJlBGUEggJmBM0CwALLAssCwAK9AvQBZwTzAfMBZwSEAj4EUwAjBCMEUwBVAGgEawBpBGkEawBpAMgAwABqBGoEwADCAL8AbADHAMcAbABrBJYAlwBsBGwElwBtBGwAbQBrBGsEbQBuBMsDiwBoBGgEiwBrAG0AkQBuBG4EkQBvBHAElABxBHEElACVAJcAegBtBG0EegB7AHIEsgBzBHMEsgCzAHkAdwBwBHAEdwCUAGkEaQDJAMkAaQC9AMQAxQB0BHQExQDGAAQBzQB1BHUEzQDLAP0A/gB2BHYE/gB3BMsA1QB1BHUE1QB4BHkE1gB6BHoE1gDOAHoEzgB7BHsEzgDPAHwE+wB9BH0E+wD8AP4A3QB3BHcE3QDeAM8ACgF7BHsECgF+BNwA2gB8BHwE2gD7AH4ECgF/BH8ECgETAdUAGgF4BHgEGgGABPwAFwF9BH0EFwEhAYAEGgGBBIEEGgEcASIBGwF5BHkEGwHWABwB/QCBBIEE/QB2BIIEOwGDBIMEOwF4ATwBPQGEBIQEPQGFBHUBuQOGBIYEuQOHBEQBiARCAUIBiARgAYkEOgGCBIIEOgE7AT0BJwGFBIUEJwEoASYBJAGJBIkEJAE6AVwBXQGKBIoEXQHxAYsESgGMBIwESgFqAY0EcwGOBI4EcwFxAYMEeAGPBI8EeAF0AY4EcQGQBJAEcQF2AY8EdAGGBIYEdAF1AXYBPAGQBJAEPAGEBIoBkQSMAYwBkQSSBK4BrwGTBJMErwGUBKsDmwOVBJUEmwONAZYEqgGXBJcEqgGsAa8BkwGUBJQEkwGUAZgEjgGZBJkEjgGTA5IBkAGWBJYEkAGqAXIDmgSyA7IDmgSbBJwEmQOdBJ0EmQOaA78BngSsAawBngSXBMQBrgGfBJ8ErgGTBCgDoAQmAyYDoATZARsDIwPNAc0BIwOhBM8BGwPOAc4BGwPNAcsByAGhBKEEyAHNAdABzwGiBKIEzwHOAccBBwPOAc4BBwOiBCYD2QEOAw4D2QHaAdMB2QHYAdgB2QGgBKMEEgPVA9UDEgMtA9UD2wGjBKME2wHdAYQDpAR2AnYCpASlBEoDSQOmBKYESQNQA0YEjgJBBEEEjgKnBFMCqATXAtcCqATaAqgEUwKpBKkEUwJUAjUEqgQ8BDwEqgSrBKwEgAJAA0ADgAJ+AvABrQSCAoICrQSuBK8EsASxBJMCkgKQAkUEjQJGBEYEjQKOApECkgKyBLMEsAS0BJgChQKXApcChQKGAqwCnAKGAoYCnAKXArUEtgSqBKoEtgSrBPQC9QK3BLcE9QK4BLkEugS7BLsEugQeBPQCtwS8BL0E8AL8Ar4EEAOjBKMEEAMSAwMDvgTdAd0BvgSjBL8EDAPaAdoBDAMOAwUDvwTVAdUBvwTaAZwCrAI3AzcDrAI4AzgDOQM3AzcDOQM6A0cDwARbA1sDwATBBFQDwgQ+Az4DwgRBA8EEwwRbA1sDwwRaA10DswNOAU4BswNRAYoExARcAVwBxARjA5oEcgOIA4gDcgNzA4UDZgODA4MDZgNnA4oDxQSGA4YDxQSHA6YDkQOSBJIEkQOMAZkEkwPGBMYEkwOWA2MDxASIAYgBxATHBIcEuQPIBMgEuQNLAckEuAONBI0EuANzAYgERAHJBMkERAG4A8gESwGLBIsESwFKAZEEigGcBJwEigGZA5UEjQGYBJgEjQGOAW8EkQByBHIEkQCyAMQAdASVAJUAdARxBMIAlgBqBGoElgBsBMEC1QO8ArwC1QMtA8oEywTMBMwEywTNBMwEuQTKBMoEuQS7BPUCHgS4BLgEHgS6BDYENwRkAGQANwRlADcEOARlAGUAOAQQAjgEOQQQAhACOQQUAjkEOgQUAhQCOgQgAjsEPAQeAh4CPAQcArYEzgSrBKsEzgQbAqcCPQRWAFYAPQRVAHECpwSMAowCpwSOAkQENgSFAoUCNgRkAM8EWgRKBM8ESgTQBKkEVALPAs8CVAI5AsACwQK9Ar0CwQK8AtEEkQLSBNIEkQKyBEQE0QRDBEME0QTSBNEERASYApgCRASFApEC0QSPAo8C0QSYAtME1ARNBE0E1ARLBEoESwTQBNAESwTUBNUE1gRTBFME1gRRBFAEUQTXBNcEUQTWBNgE1QRVBFUE1QRTBNkE2gQpAikC2gQnAtoE2wQnAicC2wRZBNoE2QR5AnkC2QTcBNUE2AR7AnsC2ATdBNYE1QR6AnoC1QR7AtcE1gR8AnwC1gR6AlgEWQTeBN4EWQTbBNsE2gR3AncC2gR5AtAE1ASAAoAC1AR/AtQE0wR/An8C0wRIA94E2wTfBN8E2wR3AmcE4ASEAoQC4AThBOIE4wTEAsQC4wTFAs8E0ASsBKwE0ASAAskCyALiBOIEyALjBAQC5AQDAgMC5ATlBOQECQPlBOUECQMIAw4C5gQNAg0C5gTnBOYECgPnBOcECgMLA/wB/QHoBOgE/QHpBDMD6gQyAzID6gTrBOsE6gQuAy4D6gQvA+gE6wT8AfwB6wQuAxgDMgPoBOgEMgPrBOwEPAPtBO0EPAM9AzwD7AQIAwgD7ATlBAMC5QQVAxUD5QTsBO4EuALnBOcEuAINAuEE7wSEAoQC7wSDAugE6QQYAxgD6QQZAxUD7AQXAxcD7ATtBJoCNAPhBOEENAPvBNgD7gQLAwsD7gTnBOAElALhBOEElAKaAkcE4wTIAkoEWgRIBJQC4ASTArEEZQRmBO8B7gHwBPAE7gF0AvAEdALxBPEEdALyBPEE8wTwBPAE8wT0BPIEdAL1BPUEdAJ1AvYE9wT4BPgE9wT5BPoE+wT8BPwE+wT9BPsE/gT9BP0E/gT/BPIE9QQABQAF9QQBBQIFAwX2BPYEAwX3BK8EZgQEBWYErwSxBGYEggIFBQUFggKuBCwCKwKrAqsCKwI0AgYFBwUCBQIFBwUDBQEF+gQABQAF+gT8BAgFCQX+BP4ECQX/BIgC9gSKAooC9gT4BAoFBgULBQYFCgUJBfwE/QTxBPEE/QTzBPEE8gT8BPwE8gQABQYFiAILBQsFiAIMBfkEDQX4BPgEDQWKAg4FZQIPBQ8FZQJnAiUAWAInACcAWAIEAGYCYwJoAmgCYwJkAkAEEAVCBEIEEAURBc4EEgUbAhsCEgUZAhIFawIZAhkCawIdAg8FZwIxADEAZwIvACYAJwArACsAJwAqABwAWwIdAB0AWwJdAicABAAqACoABAAFAGICYAI/AD8AYAI+AAEAAAAcABwAAABbAjwEqwQcAhwCqwQbAmcCaAIvAC8AaAJNAFAATwBzAnMCTwBpAoADEwV9A30DEwUzBE8AHQBpAmkCHQBdAiYAKwBkAmQCKwBLAFwAHQJeAF4AHQJsAiYERgRCBEIERgRBBHACcQKJAokCcQKMAj8AUABiAmICUABzAk0AaAJLAEsAaAJkAtQC1QJtAm0C1QJsAtUC3wJsAmwC3wLjAvMC8gLdAt0C8gLcAhQFHQQVBRUFHQQWBfoC4wLiAuIC4wLfAvsC8gK8BLwE8gL0Av8CAAPlAuUCAAMXBeUC5gL/Av8C5gIBA+YC5wIBAwED5wIYBQ8FEQUOBQ4FEQUQBQ8FdgMRBXYDDwUxABUFGQUUBRQFGQUaBcoEuwQaBRoFuwQUBd0CFgXzAvMCFgUdBLsEHgQUBRQFHgQdBCYEEQV2AxEFJgRCBDMEEwU1BDUEEwWqBIIDGwWAA4ADGwUTBRsFtQQTBRMFtQSqBBwFPwSnBKcEPwRBBPwCAQO9BL0EAQMYBW8CHAVxAnECHAWnBA0FcAKKAooCcAKJAlsE2AIXBRcF2ALlAlwDgQFdA10DgQGAAYQBgwFeA14DgwFfA4MBhQFfA18DhQFgA4UBhgFgA2ADhgFhA4YBhwFhA2EDhwFiA2MDiAFcA1wDiAGBAboBrAOVA5UDrAOUA6UDvAGVA5UDvAG6Aa4DrQOhA6EDrQOnA68DrgOiA6IDrgOhA7gBsAOiA6IDsAOvA7EDsAO2AbYBsAO4AbIDmwSWA5YDmwTGBJQDrAOWA5YDrAOyA8ADvwNPA08DvwNOA04DvwN0A3QDvwPBAwgCwwMHAgcCwwPCAwcCwgMBAgECwgPEAwECxAMCAgICxAPFAwICxQNRA1EDxQPGAx0FxwNMA0wDxwNLA8cDwANLA0sDwANPA80DzANTA1MDzANUA8wDzgNUA1QDzgPCBNADzwNVA1UDzwNWA1YDzwNXA1cDzwPRA1cD0QNYA1gD0QPSA1gD0gNZA1kD0gPTA8MEHgVaA1oDHgXUA9QDzQNaA1oDzQNTA4gBxwRqAWoBxwSMBMcDHQWzALMAHQVzBNQDHgUTARMBHgV/BB0DHAMUBBQEHAO3Au8BrQRdAV0BrQTwAfQE8wQfBR8F8wQgBf0E/wTzBPME/wQgBQoFIAUJBQkFIAX/BAgFBwUJBQkFBwUGBUcCSwIwAjACSwJeBF8AXQBcAF0AXwD3AsQBnwSaA5oDnwSdBMQBmgO+Ab4BmgOYA78BvgGcA5wDvgGYA54EvwGqA6oDvwGcA8UBxgHAAcABxgHBAaQBogHAAcABogHFAaEBogGjAaMBogGkAaMBqAOhAaEBqAO9AbcCHAO2ArYCHAMhBR8DJAMUBBQEJAMdA9cDKgMiBSIFKgMpA9wBwwLYA9gDwwLJAuIE7gTJAskC7gTYA7gC7gTEAsQC7gTiBMQCxgK4ArgCxgK5Al4A5AJfAF8A5ALrAl8A6wL2AvYC6wLpAvYC6QIXBBcE6QIZBAIEAAQZBBkEAAQXBAIE8QMABAAE8QPtA/ED8gPtA+0D8gPrA1cBUgFZAVkBUgFUAYMCIwX1AfUBIwX2Ae8EJAWDAoMCJAUjBSQF7wQlBSUF7wQ0AzUDJgU0AzQDJgUlBSYFNQM7AzsDNQM2A9IBIQXRAdEBIQUcA3UC5AEnBScF5AHmAX0CRwM/Az8DRwNbA98EdwKlBKUEdwJ2AooDeALcBNwEeAJ5AnUCJwX1BPUEJwUoBfUEKAUBBQEFKAUpBSoF+gQpBSkF+gQBBVAD6wHdBN0E6wF7AisF+wQqBSoF+wT6BCwF/gQrBSsF/gT7BC0FCAUsBSwFCAX+BC4FBwUtBS0FBwUIBQcFLgUDBQMFLgUvBQMFLwX3BPcELwUwBfcEMAX5BPkEMAUxBTEFMgX5BPkEMgUNBXACDQVuAm4CDQUyBSoEQwQoBCgEQwQzBTQFMwXSBNIEMwVDBNIEsgQ0BY0CswSLAocCiwK0BLQEiwKzBK8EBAUMBQwFBAULBQoFHwUgBR8FCgU1Ba0E7wH0BPQE7wHwBK0E9ASuBK4E9AQfBTUFBQUfBR8FBQWuBDUFCwUEBQsFNQUKBWYEBQUEBQQFBQU1BbQEDAWHAocCDAWIAgwFtASvBK8EtASwBIgCBgX2BPYEBgUCBSUDIAMnAycDIAMiBdcDIgUhAyEDIgUgAyEDEgTXA9cDEgQgBBIE/AMgBCAE/AMIBAkECATlA+UDCAT8A+UD5gMJBAkE5gM2BQ0DNwUPAw8DNwUeAx8DHgMkAyQDHgM3BRYF3QIfBB8E3QLWAxUFFgUKBAoEFgUfBAoECwQVBRUFCwQZBeED6QPiA+ID6QPqA/QD8wM4BTgF8wMGBDkFCwQ2BTYFCwQJBDoFGgU7BTsFGgUZBcsEygQ6BToFygQaBTsFGQU5BTkFGQULBDwFPQU+BT4FPQU/BT0FQAU/BT8FQAVBBUAFQgVBBUIFQwVBBUMFRAVBBUEFRAVFBUQFRgVFBUUFRgVHBUYFSAVHBUgFSQVHBUcFSQVKBUkFSwVKBUsFTAVKBUwFTQVKBUoFTQVOBU0FTwVOBfYB+QH3AfcB+QH4AfkB9gH9Af0B9gEjBf0BIwXpBOkEIwUkBeIBjwPhAeEBjwMxAwQC4QEvAy8D4QExAy8D6gQEAgQC6gTkBAwCUgMLAgsCUgMWAw4CCwIXAxcDCwIWAxcD7QQOAg4C7QTmBIoD5gHFBMUE5gHlAeYBigMnBScFigPcBCcF3AQoBSgF3ATZBCgF2QQpBSkF2QQpAqQEpgSlBKUEpgRQA90E3wRQA1AD3wSlBNgE3gTdBN0E3gTfBFUEWATYBNgEWATeBEcD6AHABMAE6AHnAUgDfAJHA0cDfALoAdME1wRIA0gD1wR8Ak0EUATTBNMEUATXBAkD5AQzAzMD5ATqBAQDCQPMAcwBCQMzAwoD5gQ9Az0D5gTtBAIDCgPXAdcBCgM9A+kEJAUZAxkDJAUlBRkDJQUGAwYDJQUmBQYDJgUHAwcDJgU7AwcDOwOiBKIEOwM6AzkD0AE6AzoD0AGiBNABOQPSAdIBOQO1ArYCIQW1ArUCIQXSAQUDBAPLAcsBBAPMAaEEvwTLAcsBvwQFAyMDDAOhBKEEDAO/BCIDDQMjAyMDDQMMAyQDNwUiAyIDNwUNAwMDAgPYAdgBAgPXAb4EAwOgBKAEAwPYAaAEKAO+BL4EKAMQAxEDEAMnAycDEAMoAyIFKQMnAycDKQMRA0wETgRNBE0ETgRQBDsCPQJMBEwEPQJOBD0COwI/Aj8COwI6AlICTQI6AjoCTQI/Ak0CUgJOAk4CUgJQAlwEXQRQAlACXQROAlsE4QJcBFwE4QJdBOECWwTiAuICWwQXBQAD+gIXBRcF+gLiAv4C+QIAAwAD+QL6Au0C6gL+Av4C6gL5Au0C7ALqAuoC7ALoAhgE6AIbBBsE6ALsAhsEBAQYBBgEBAQDBO8DAwT1A/UDAwQEBPUD9gPvA+8D9gPwA0UCKwUqAioCKwUqBWMELAVFAkUCLAUrBWEELQVjBGMELQUsBS4CLgVhBGEELgUtBS4FLgIvBS8FLgIsAi8FLAIwBTAFLAKrAjAFqwIxBTEFqwKkAjIFMQVYAFgAMQWkAm4CMgVXAFcAMgVYAG8CbgJUAFQAbgJXABwFbwJTAFMAbwJUAD8EHAU+BD4EHAVTAEAEPwQnBCcEPwQ+BCcEgQNABEAEgQMQBQ4FEAWfAp8CEAWBA2UCDgVJAEkADgWfAkkASABlAmUCSABmAkgAowJmAmYCowJjAiQAYwKdAp0CYwKjAiUAJACeAp4CJACdAp4CqQIlACUAqQJYAqgCWQKpAqkCWQJYAqoCWgKoAqgCWgJZAloCqgJcAlwCqgIgAFwCIABeAl4CIAAiAF4CIgBqAmoCIgCgAnICagKiAqICagKgAmECcgJBAEEAcgKiAkEAQABhAmECQABfAoIDXwJ/A38DXwJAAM4EtgSnAqcCtgQ9BGsCGAJtAm0CGAKmAjECMwIvAi8CMwJVAlQEVgRVBFUEVgRYBEMCVwJUBFQEVwJWBEICVgJDAkMCVgJXAkoCZARCAkICZARWAkgCXwRKAkoCXwRkBC8CVQJIAkgCVQJfBDMCMQI1AjUCMQLUAm0CpgLUAtQCpgI1AhcCGAISBRIFGAJrAqcCFwLOBM4EFwISBSEEPQS1BLUEPQS2BCIEIQQbBRsFIQS1BH8DIgSCA4IDIgQbBSkFKQIqBSoFKQIqAv//LTQAAIA///8fMwAAAICFa3QxAAAgswAAgD8AAAAAAACAPwAAALSka3SxAAAAgPgHFryrQiC90nRkvQAAgD/fu1w/DjRUPrOg7D4AAACATkwAv1xW9j4jIjg/AAAAABMhlr3pD1q/0ckEPwAAAIDOCQ68i7DzvBRcYLwAAIA/aNNdP2kn1T56AY0+AAAAgEpN874P4wQ/tN81PwAAAACaehw+Dxk/v/PKJT8AAACAn8SyuUq03LzHF8c8AACAP2+rYz/bqZs+T96uPgAAAICIfui+NcssP/zgFD8AAAAAYglcvSwbLL+gAz0/AAAAgD16O7x+cZu8hTl2PQAAgD9GsmE/OWWfPsWbtT4AAACA7bTvvnT2Kz8o+BI/AAAAACbdc72mFSy/Z+s8PwAAAIAqGEm8QgScvN82mT0AAIA/dWApPb3Dfz/7njk8AAAAgNlfAL7Hnca7wPl9PwAAAAB3wn0//totvdb//z0AAACAgqxEO7q4Ar2+09m8AACAP4ZEgz2TWH4/ys+/PQAAAIBVJ1I86t7BvUjUfj8AAAAA1nN/PwQ1gL1hGpq8AAAAgDzNUDxB2RG9d6DwPAAAgD8cRCo84+R+P3T2vD0AAACATDNQPU3Ovb3akH4/AAAAALynfz/Z8bi79j5TvQAAAICzSIc8c3ASvUIMmD0AAIA/ZVCMvOyVfz+8JF69AAAAgPVD0j3vMWQ9XD9+PwAAAIAFnH4/bno7PCDh070AAACAz5W3PFDep7xgPtA9AACAP/MwoLwwl38/bUJZvQAAAIAc0f49wpBhPYOefT8AAACAG/Z9P/9GUTywTgC+AAAAgI6YyzzLN6i8bN7mPQAAgD8l3+q9uUx+PwW5GDwAAACAZLEyvSAabLzKun8/AAAAAMkQfj90yuk9gUY4PQAAAIBTaD+6BKsHvT3h3rwAAIA/gjVbvLGDfj83mto9AAAAgCfByz2K09a9fk99PwAAAID1tH4/q3LDPKiyx70AAACAzJdau8scJb3DWwQ9AACAP6ac9by+q34/VCvHPQAAAICg2BA+9Zq8vbVTfD8AAACASE99P85jMT1PRA2+AAAAgN5pdTpd+CO92CajPQAAgD/oos29p7Z9P6a7s70AAACAnKYEPhfHzT1OiXw/AAAAgMKJfD9CkrM9A8wNvgAAAIDptyM7/p2evIXd5j0AAIA/ZNrVvRijfT/pBrG9AAAAgAZ57z1M0Mk9QP18PwAAAICt1Xw/ZaO+Pf0qAb4AAACAfQSVOl/MoLzezP89AACAP7+zfr4ivnc/uPQjPQAAAIDKygk+PbXRu5qqfT8AAACAy4x1P6jygD6ytwO+AAAAgKXYR7x2IxS9yFHivAAAgD+g5be9Wj19PxPz7D0AAACAn9Z0PpEau73VeHc/AAAAgHGCdz//bOo9S8xpvgAAAIDAPIK8UmEbvfjn9zwAAIA/QQAcvkfxej8MLAE+AAAAgBgjkT4bqKG9hKp0PwAAAICqYXI/9bU5PucciL4AAACACRQfvPrgIr3oU5Y9AACAP209L74XqXs/bbyGPQAAAIA+Fks+kj7+vPnJej8AAACAfw93P64IOT6oNEK+AAAAgG+rj7wmDhC98+rNPQAAgD/FXTa+4Uh7P/2hjT0AAACA61ZKPlziB70Mz3o/AAAAgMPGdj9CqUA+BpBAvgAAAIAUDo+8ClASvagS5j0AAIA/ESvMvgAuaT+c7tk9AAAAgHeLij6Vj8Q713F2PwAAAIAPUGA/TkrTPrLWfr4AAACARuG1vJO3Jb1gfIO8AACAPwMiZr7pxnY/KrcRPgAAAIClHXU+EBCyvR6Pdz8AAACAtM5xP2C2gD6sRli+AAAAgKreAb3HZxi9ZmS+PAAAgD9+cpG+nfdyP1xhCz4AAACAIP+vPrLjAb1eQ3A/AAAAgPMiZT8+dqA+q2yivgAAAIDahre85oQavW60fT0AAIA/kxaVvgBddD+xa4I9AAAAgJsMfz7oVDo8ROp3PwAAAIDhdWw/MoCYPsbYdr4AAACADk78vCuWCr07ZqY9AACAP667lL6SD3Q/4sunPQAAAIDDLZw+OP01PFnIcz8AAACAIy5oP1Rumj4MjJa+AAAAgEBQz7zLigu9/QzCPQAAgD8=");var De=(s,e,t)=>new L(s,e,t),Zn=.0145,wv=.0092,Mp=["index","middle","ring","pinky"],Qa=4172287,Ns=16726818,Sp=4054148,Qt=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),_c=(s,e,t)=>s+(e-s)*t,bp=null,Av=()=>bp||(bp=new fc().parseAsync(ja.buffer.slice(ja.byteOffset,ja.byteOffset+ja.byteLength),""));function Rv(s){return new tn({color:12946019,roughness:.52,sheen:.5,sheenColor:new Ve(16751216),sheenRoughness:.5,clearcoat:.12,clearcoatRoughness:.6})}var Iu=class{constructor(e,t){this.g=new bt;let n=e.scene.clone(!0);this.bones={},this.rest={};let i=[];e.scene.traverse(o=>i.push(o));let r=[];n.traverse(o=>r.push(o));let a=new Map(i.map((o,l)=>[o,r[l]]));e.scene.updateMatrixWorld(!0),this.mat=Rv(),i.forEach((o,l)=>{if(o.isSkinnedMesh){let c=r[l];c.material=this.mat,c.frustumCulled=!1,c.castShadow=!0,c.bind(new wi(o.skeleton.bones.map(h=>a.get(h)),o.skeleton.boneInverses),o.bindMatrix),c.skeleton.bones.forEach(h=>{this.bones[h.name]=h,this.rest[h.name]={p:h.position.clone(),q:h.quaternion.clone()}})}}),this.g.add(n),this.bar=t,this.solve(),this.arm=this.forearm(),this.g.add(this.arm),this.pose(0,0,0)}key(e){return this.bones[e]?e:Object.keys(this.bones).find(t=>t.replace(/[^a-z]/gi,"")===e.replace(/[^a-z]/gi,""))}chain(e){return["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(t=>this.key(e+"-finger-"+t))}solve(){this.curl={};let e=this.bar;Mp.forEach(t=>{let n=this.chain(t),i=n.map(l=>this.rest[l].p),r=0,a=i[1].clone(),o=[];for(let l=1;l<4;l++){let c=i[l+1].clone().sub(i[l]),h=Zn+wv*[1.18,1,.88][l-1],u=0,d=!1,f=[1.75,1.95,1.35][l-1];for(;u<f;u+=.01){let m=c.clone().applyAxisAngle(De(0,0,1),-(r+u)),x=m.length(),p=De(e.x-a.x,e.y-a.y,0),g=Math.max(0,Math.min(1,(p.x*m.x+p.y*m.y)/(m.x*m.x+m.y*m.y)));if(Math.hypot(p.x-m.x*g,p.y-m.y*g)<h&&u>.05){d=!0;break}}o.push(Math.max(0,u-.01)),r+=Math.max(0,u-.01),a.add(c.clone().applyAxisAngle(De(0,0,1),-r))}this.curl[t]=o})}forearm(){let e=new bt,t=[[.0265,0],[.027,.03],[.03,.07],[.037,.12],[.044,.17],[.046,.21],[.045,.26],[.045,.27]].map(l=>new ce(l[0],l[1])),n=new nt(new Ts(new Ms(t).getPoints(40),40),this.mat);n.scale.set(.84,1,1.12),n.castShadow=!0,e.add(n);let i=new Lt({color:1316379,roughness:.85}),r=new nt(new Ts([[.0282,0],[.0312,.004],[.0318,.03],[.0318,.05],[.0298,.055]].map(l=>new ce(l[0],l[1])),40),i);r.scale.set(.9,1,1.12),r.position.y=-.006,r.castShadow=!0,e.add(r),this.bandMat=new Lt({color:Ns,emissive:Ns,emissiveIntensity:.5});let a=new nt(new _n(.0324,.0324,.006,40),this.bandMat);a.scale.set(.9,1,1.12),a.position.y=.021,e.add(a);let o=new nt(new Ts([[.0468,.2],[.0482,.205],[.049,.26],[.0485,.33],[.043,.36],[.03,.375],[1e-4,.38]].map(l=>new ce(l[0],l[1])),40),i);return o.scale.set(.84,1,1.12),o.castShadow=!0,e.add(o),e.position.copy(this.rest[this.key("wrist")].p).add(De(-.002,.008,.002)),e}pose(e,t,n,i){let r=De(0,0,1);Mp.forEach((p,g)=>{let b=this.chain(p),E=this.curl[p],v=0,A=Qt(e*1.25-g*.08),M=this.rest[b[1]].p.clone();for(let _=1;_<5;_++){let T=this.rest[b[_]];this.bones[b[_]].position.copy(M),_<4&&(v+=_c([.18,.12,.08][_-1],E[_-1],A),M=M.clone().add(this.rest[b[_+1]].p.clone().sub(T.p).applyAxisAngle(r,-v))),this.bones[b[_]].quaternion.copy(new Dt().setFromAxisAngle(r,-v)).multiply(T.q)}});let a=this.bar,o=["thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip"].map(p=>this.key(p)),l=o.map(p=>this.rest[p].p),c=[l[0],De(.004,.012,-.047),De(-.012,0,-.074),De(-.02,-.006,-.09)],h=[l[0].clone(),De(a.x-.003,a.y+.03,-.035),De(a.x-.033,a.y+.02,-.027),De(a.x-.047,a.y-.012,-.003)],u=[l[0].clone(),De(.03,-.004,-.036),De(a.x+.029,a.y-.022,-.036),De(a.x+.012,a.y-.034,-.034)],d=Qt(t),f=i?u:h,m=c.map((p,g)=>{let b=p.clone().lerp(f[g],d);if(!i&&g>0){let E=Math.sin(d*Math.PI)*.016;b.x-=E,b.y+=E*.6}return b}),x=m[0].clone();for(let p=0;p<4;p++){let g=this.rest[o[p]];if(this.bones[o[p]].position.copy(x),p<3){let b=l[p+1].clone().sub(l[p]),E=m[p+1].clone().sub(x).normalize();this.q=new Dt().setFromUnitVectors(b.clone().normalize(),E),x=x.clone().add(E.multiplyScalar(b.length()*1))}this.bones[o[p]].quaternion.copy(this.q).multiply(g.q)}this.arm.rotation.z=n}};function Us(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d"),r='800 64px "Saira Condensed", Impact, sans-serif';i.font=r;let a=Math.ceil(i.measureText(s).width)+56;n.width=a,n.height=96,i.font=r,i.fillStyle="rgba(8,9,11,.82)",i.beginPath(),i.roundRect(2,2,a-4,92,26),i.fill(),i.strokeStyle=e,i.lineWidth=4,i.stroke(),i.fillStyle="#fff",i.textBaseline="middle",i.textAlign="center",i.fillText(s,a/2,51);let o=new ii(n);o.colorSpace=zt;let l=new _s(new Xi({map:o,transparent:!0,depthTest:!1}));return l.scale.set(t*a/96,t,1),l.renderOrder=10,l}function Os(s,e,t,n){let i=e.clone().sub(s),r=new bt,a=new Dt().setFromUnitVectors(De(0,1,0),i.clone().normalize());return[[t,.95],[t*3.2,.2]].forEach(([o,l])=>{let c=new nt(new _n(o,o,i.length(),16,1,!0),new Xt({color:n,transparent:!0,opacity:l,depthWrite:!1,blending:Rs}));c.position.copy(s).addScaledVector(i,.5),c.quaternion.copy(a),r.add(c)}),r}var eo=(s,e,t)=>s.traverse(n=>{n.isMesh&&(e!=null&&n.material.color.setHex(e),n.material.__o==null&&(n.material.__o=n.material.opacity),n.material.opacity=n.material.__o*t)});function Cv(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d");e.fillStyle="#777",e.fillRect(0,0,64,64),e.lineWidth=3;for(let n=-64;n<128;n+=16)e.strokeStyle="#111",e.beginPath(),e.moveTo(n,0),e.lineTo(n+64,64),e.moveTo(n+64,0),e.lineTo(n,64),e.stroke();let t=new ii(s);return t.wrapS=t.wrapT=Qn,t}function Tp(s){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#15171c",t.fillRect(0,0,512,512),t.translate(256,256),t.strokeStyle=s,t.lineWidth=10,t.beginPath(),t.arc(0,0,226,0,7),t.stroke(),t.strokeStyle="#2b2f38",t.lineWidth=26,t.beginPath(),t.arc(0,0,196,0,7),t.stroke(),t.fillStyle="#e8ebf0",t.font='800 54px "Saira Condensed", Impact, sans-serif',t.textAlign="center",[0,Math.PI].forEach(i=>{t.save(),t.rotate(i),t.fillText("ROOT STRENGTH",0,-108),t.restore()});let n=new ii(e);return n.colorSpace=zt,n.anisotropy=4,n}function Lu(s){let e=new bt,t=new Lt({color:13225686,metalness:1,roughness:.24}),n=Cv();n.repeat.set(15,42);let i=new Lt({color:11186362,metalness:1,roughness:.42,bumpMap:n,bumpScale:3}),r=(o,l,c,h)=>{let u=new nt(new _n(o,o,l,40),h||t);return u.rotation.z=Math.PI/2,u.position.x=c,u.castShadow=u.receiveShadow=!0,e.add(u),u},a=.655;if(s==="ez"){a=.4;let o=[[-a,0],[-.27,0],[-.215,-.022],[-.095,.03],[-.045,0],[.045,0],[.095,.03],[.215,-.022],[.27,0],[a,0]].map(u=>De(u[0],0,u[1])),l=new _r;for(let u=0;u<o.length-1;u++){let d=o[u].clone(),f=o[u+1].clone(),m=u?d.clone().lerp(f,.12):d,x=u<o.length-2?d.clone().lerp(f,.88):f;l.add(new gr(m,x)),u<o.length-2&&l.add(new vs(x,f,f.clone().lerp(o[u+2],.12)))}let c=[];l.curves.forEach(u=>c.push(...u.getPoints(6)));let h=new nt(new Ea(new Ji(c.filter((u,d)=>!d||u.distanceTo(c[d-1])>1e-4),!1,"centripetal"),260,Zn,20),i);n.repeat.set(70,4),h.castShadow=!0,e.add(h)}else if(s==="hex"){let c=[De(-.52,0,0),De(-.33,0,-.3),De(.33,0,-.3),De(.52,0,0),De(.33,0,.3),De(-.33,0,.3)],h=new Lt({color:10133932,metalness:1,roughness:.32});c.forEach((u,d)=>{let f=c[(d+1)%6],m=f.clone().sub(u),x=new nt(new _n(.0165,.0165,m.length()+.02,24),h);x.position.copy(u).addScaledVector(m,.5),x.quaternion.setFromUnitVectors(De(0,1,0),m.normalize()),x.castShadow=!0,e.add(x)}),[-1,1].forEach(u=>{let d=new nt(new _n(Zn,Zn,.36,32),i);d.rotation.x=Math.PI/2,d.position.set(u*.31,0,0),d.castShadow=!0,e.add(d),n.repeat.set(5,14),[-1,1].forEach(f=>{let m=De(u*.31,0,f*.18),x=De(u*.355,0,f*.245),p=x.clone().sub(m),g=new nt(new _n(Zn,Zn,p.length(),20),h);g.position.copy(m).addScaledVector(p,.5),g.quaternion.setFromUnitVectors(De(0,1,0),p.normalize()),e.add(g)})}),a=.53}else{r(Zn,a*2,0,t),[-1,1].forEach(l=>{r(Zn+2e-4,.255,l*.27,i),r(Zn+2e-4,.2,l*.53,i)}),r(Zn+2e-4,.12,0,i);let o=new Lt({color:2106412,metalness:.6,roughness:.6});[-1,1].forEach(l=>r(Zn+6e-4,.008,l*.405,o))}return[-1,1].forEach(o=>{r(.036,.03,o*(a+.012)),r(.0255,.3,o*(a+.17));let l=o<0?"#ff3b22":"#3fa9ff";[0,.056].forEach((c,h)=>{let u=h?.17:.215,d=new nt(new _n(u,u,.05,72),[new Lt({color:1777188,roughness:.62}),new Lt({map:Tp(l),roughness:.6}),new Lt({map:Tp(l),roughness:.6})]);d.rotation.z=Math.PI/2,d.position.x=o*(a+.056+c),d.castShadow=!0,d.name="plate",e.add(d)})}),e}function Ep(s,e,t){let n={dead:!1,step:0,t:0,play:!0,raf:0,last:0,wrong:!1},i;try{i=new Nr({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}i.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),i.shadowMap.enabled=!0,i.shadowMap.type=wr,i.toneMapping=Ps,i.toneMappingExposure=1.02,i.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block",s.appendChild(i.domElement);let r=new bi,a=new Vt(34,1,.02,12),o=new ns(i);r.environment=o.fromScene(new kr,.04).texture,r.environmentIntensity=.42;let l=new Ni(16773604,2.3);l.position.set(.6,1.8,1.3),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-.8,right:.8,top:.6,bottom:-.6,near:.2,far:4}),l.shadow.bias=-4e-4,l.shadow.normalBias=.004,r.add(l);let c=new Cn(Ns,1.5,4);c.position.set(-1,.3,-.5),r.add(c);let h=new Cn(2068479,2.2,4);h.position.set(1,.3,-.5),r.add(h);let u=new nt(new ri(6,6),new Es({opacity:.45}));u.rotation.x=-Math.PI/2,u.position.y=-.36,u.receiveShadow=!0,r.add(u);let d=new Br(a,i.domElement);d.enablePan=!1,d.enableDamping=!0,d.minDistance=.28,d.maxDistance=2.6;let f=0;d.addEventListener("start",()=>{f=performance.now(),n.user=!0});let m=e.bar||"bar",x=e.dir==="press";r.add(Lu(m));let p=m==="hex"?.31:e.x,g=new bt;r.add(g),g.scale.x=-1;let b=new bt;r.add(b);let E=[],v=x?De(-.0035,.004,0):De(-.001,-.016,0),A={over:[De(0,0,-1),De(0,1,0),De(1,0,0)],under:[De(0,0,1),De(0,1,0),De(-1,0,0)],neutral:[De(1,0,0),De(0,1,0),De(0,0,1)]}[e.grip],M=new Dt().setFromRotationMatrix(new et().makeBasis(...A)),_=x?-.24:0,T=x||e.grip==="under"?-1:1,D=x?Math.PI+.16:e.lean!=null?e.lean:.42,C=m==="ez"?Math.atan2(.052,.12):0,B=[new bt,new bt];b.add(B[0]),g.add(B[1]);let H=new bt;r.add(H);let U=.105,V=-1,J=p-(e.grip==="neutral"?0:.045),ne=Os(De(-p,U,0),De(p,U,0),.0022,Qa);H.add(ne),[-1,1].forEach(Te=>H.add(Os(De(Te*p,.02,0),De(Te*p,U+.018,0),.0016,Qa)));let q=Us(e.widthLabel,"#3fa9ff",.052);q.position.set(0,U+.055,0),H.add(q);let ee=new bt;[-1,1].forEach(Te=>ee.add(Os(De(Te*.2,-.16,0),De(Te*.2,.062,0),.0014,16777215)));let I=Us("SHOULDERS","#c9ced6",.03);I.position.set(0,-.12,.02),ee.add(I),H.add(ee);let ie=Os(De(0,-.13,0),De(0,.33,0),.0022,Sp),me=Us("STRAIGHT WRIST","#3ddc84",.034),ve=Us("BENT WRIST","#ff3b22",.034),He=Us(e.badLabel||"NO THUMB = NO LOCK","#ff3b22",.025);[me,ve,He].forEach(Te=>r.add(Te));function X(){let Te=s.clientWidth,ae=s.clientHeight;!Te||!ae||(i.setSize(Te,ae,!1),a.aspect=Te/ae,a.updateProjectionMatrix())}let Me=new ResizeObserver(X);Me.observe(s),X();let Ae=[5.2,4.2,4.6,5.6,4.8,5.2],Ue=x?-1:1,pe=()=>Math.max(1,.82/a.aspect),Ne=e.grip==="under"?-1:1,xt=e.grip==="neutral",qe=m==="ez"?.49:.66,it=[()=>[De(0,.42,1.28).multiplyScalar(pe()*(.62+p*1.5)),De(0,x?-.01:.035,0)],()=>xt?[De(p-.42,.12,.16),De(p,.02,0)]:[De(p+.24,x?.2:.04,x?-.42:.44*Ne),De(p,x?-.02:.025,0)],()=>xt?[De(p-.4,.1,-.2),De(p,.02,0)]:[De(p-.2,x?.12:-.05,x?-.44:.46*Ne),De(p,x?-.015:.02,0)],()=>xt?[De(p+.1,.2,.8),De(p,.075,0)]:[De(p-qe,x?.02:.06,.14),De(p,Ue*.075,0)],()=>[De(.5,.42,1.36).multiplyScalar(pe()*(.7+p*1.1)),De(0,Ue*.05,0)],()=>xt?[De(p-.4,.1,-.2),De(p,.02,0)]:[De(p-.2,x?.12:-.05,x?-.44:.46*Ne),De(p,x?-.015:.02,0)]];Av().then(Te=>{n.dead||(E=B.map(ae=>{let Ce=new Iu(Te,v);Ce.g.position.set(-v.x,-v.y,0);let $e=new bt;return $e.quaternion.copy(new Dt().setFromAxisAngle(De(1,0,0),D)).multiply(M),$e.add(Ce.g),ae.add($e),Ce.sp=$e,Ce}),ie.position.copy(E[0].arm.position),ie.rotation.z=_,ie.traverse(ae=>{ae.isMesh&&(ae.material.depthTest=!1,ae.renderOrder=5)}),E[0].g.add(ie),n.ready=!0,s.setAttribute("data-ready","1"))}).catch(Te=>{console.error(Te),s.setAttribute("data-failed","1")});let ht=it[0]()[0].clone(),oe=it[0]()[1].clone();a.position.copy(ht),d.target.copy(oe);function ge(Te){let ae=n.step,Ce=n.t,$e=Ce/Ae[ae],ut=p,N=0,St=1,tt=1,je=0,fe=!1,yt=0,We=0,ze=!1;if(ae===0&&(ut=_c(m==="hex"?p:.07,p,Qt((Ce-.5)/1.8)),N=1-Qt((Ce-2.4)/.8),St=0,tt=0,yt=Qt((Ce-.3)/.6)),ae===1&&(N=1-Qt((Ce-.4)/1.5),St=0,tt=0),ae===2&&(St=Qt((Ce-.5)/1.4),tt=Qt((Ce-1.7)/1.1)),ae===3){let k=Qt((Ce-.8)/.7)*(1-Qt((Ce-2.8)/.8));je=k*.8*T,ze=k>.25,We=Qt((Ce-.2)/.5)}ae===5&&(fe=Ce>1.2&&Ce<3.9,tt=fe?Qt((Ce-1.2)/.6)*(1-Qt((Ce-3.3)/.6)):Ce<=1.2?1-Qt((Ce-.6)/.6):Qt((Ce-3.9)/.7),e.badBend&&(fe=!1,tt=1,je=.8*T*Qt((Ce-1)/.7)*(1-Qt((Ce-3.4)/.8))),ze=Ce>1.2&&Ce<3.7),B.forEach((k,ue)=>{k.position.set(m==="ez"?_c(.07,.155,Qt((ut-.07)/(p-.07))):ut,0,m==="ez"?.004:0),k.rotation.y=m==="ez"?C:0}),E.forEach(k=>{k.g.position.set(-v.x+N*.075,-v.y+N*.02,0),k.pose(St,tt,_+je,fe);let ue=ze?1:0;k.k=_c(k.k||0,ue,.12),k.mat.emissive.setHex(Ns),k.mat.emissiveIntensity=k.k*.2,k.bandMat.color.setHex(ze?Ns:Qa),k.bandMat.emissive.setHex(ze?Ns:Qa)}),B[1].visible=ae!==3,H.visible=yt>.01||ae===4,eo(ne,Qa,ae===4?.5:yt),q.material.opacity=ae===4?.9:yt,I.material.opacity=ae===4?0:yt*.9,eo(ee,null,ae===4?0:yt*.55),ie.visible=ae===3,eo(ie,ze?Ns:Sp,We),me.visible=ae===3&&!ze&&Ce>.3,ve.visible=ae===3&&ze||ae===5&&ze&&!!e.badBend,He.visible=ae===5&&ze&&!e.badBend,[me,ve,He].forEach(k=>k.position.set(p,ae===5?x?.085:-.1:Ue*-.1,.02));let w=it[ae](),y=1-Math.pow(.0025,Te);n.user||(a.position.lerp(w[0],y),d.target.lerp(w[1],y),ae!==0&&(a.position.x+=Math.sin(n.T*.7)*6e-4))}n.T=0;function de(Te){if(n.dead)return;let ae=n.last?Math.min(.05,(Te-n.last)/1e3):.016;n.last=Te,n.T+=ae,n.ready&&n.play&&(n.t+=ae,n.t>=Ae[n.step]&&Re((n.step+1)%Ae.length)),ge(ae),d.update(),i.render(r,a),n.raf=requestAnimationFrame(de)}function Re(Te){n.step=Te,n.t=0,n.user=!1,t&&t(Te)}return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(n.play=!1),n.raf=requestAnimationFrame(de),{go:Re,play(Te){n.play=Te},get playing(){return n.play},get step(){return n.step},test(Te,ae){n.play=!1,n.step=Te,n.t=ae,n.user=!1;for(let Ce=0;Ce<60;Ce++)ge(.05);d.update(),i.render(r,a)},end(){n.dead=!0,cancelAnimationFrame(n.raf),Me.disconnect(),d.dispose(),i.dispose(),o.dispose(),i.domElement.remove()}}}var W=(s,e,t)=>new L(s,e,t),no=()=>new Dt,io=W(0,1,0),Bi=W(1,0,0),Uu=W(0,0,1),Sn=(s,e)=>no().setFromAxisAngle(s,e),mn=Math.PI/180,sn=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Ht=(s,e,t)=>s+(e-s)*t,Ou=(s,e,t)=>Math.max(e,Math.min(t,s)),Gt=3073647,Ip=16724821,Du=4172287,Nu=16726818,Fu=["pecs","delts","triceps","biceps","lats","traps","blades","abs","lowback","glutes","quads","hams","calves","forearms","feet","shorts"],wp=null;function Pv(s){return wp||(wp=fetch(s).then(e=>{if(!e.ok)throw new Error("body "+e.status);return e.arrayBuffer()}).then(e=>{let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),i=new Pt,r=4+t,a=h=>h+3&-4,o=new Int16Array(e,r,n.n*3),l=new Float32Array(n.n*3);for(let h=0;h<l.length;h++)l[h]=o[h]/32767*n.s;r+=a(n.n*6),i.setIndex(new kt(new Uint16Array(e,r,n.t*3),1)),r+=a(n.t*6),i.setAttribute("position",new kt(l,3)),i.setAttribute("skinIndex",new kt(new Uint8Array(e,r,n.n*4),4)),r+=n.n*4,i.setAttribute("skinWeight",new kt(new Uint8Array(e,r,n.n*4),4,!0)),r+=n.n*4;let c=new Ti(new Uint8Array(e,r,n.n*16),16);["mA","mB","mC","mD"].forEach((h,u)=>i.setAttribute(h,new ni(c,4,u*4,!0))),i.computeVertexNormals();{let h=i.attributes.normal,u=W(),d=W();for(let f=0;f<n.n;f++){let m=l[f*3],x=l[f*3+1],p=l[f*3+2];if(x<.735||Math.abs(m)>.12)continue;let g=sn((x+Ou(p,-.1,.16)*.18-.75)/.05);u.set(m/.0064,(x-.842)/.01124,(p-.092)/.01).normalize(),d.fromBufferAttribute(h,f).lerp(u,g).normalize(),h.setXYZ(f,d.x,d.y,d.z)}}return{g:i,bones:n.bones}}))}var Bu=class{constructor(e){this.N={},this.order=e.bones.map(l=>l[0]),this.rest={},this.par={},e.bones.forEach(l=>{this.rest[l[0]]=W(l[2],l[3],l[4]),this.par[l[0]]=l[1]<0?null:e.bones[l[1]][0]});let t=this.order.map(l=>{let c=new Yi;return c.position.copy(this.rest[l]),this.N[l]=c,c}),n=new bt;t.forEach(l=>n.add(l)),this.u={uG:{value:new Float32Array(16)},uC:{value:Fu.map(()=>new Ve(Gt))},uX:{value:0},uT:{value:0},uRim:{value:new Ve(8228095)}};let i=this.mat=new Lt({color:8817557,roughness:.5,metalness:.08,transparent:!0});i.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 mA,mB,mC,mD; varying vec4 vA,vB,vC,vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=mA;vB=mB;vC=mC;vD=mD;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA,vB,vC,vD; uniform float uG[16]; uniform vec3 uC[16]; uniform float uX; uniform vec3 uRim;`).replace("#include <color_fragment>",`#include <color_fragment>
float mv[16]; mv[0]=vA.x;mv[1]=vA.y;mv[2]=vA.z;mv[3]=vA.w;mv[4]=vB.x;mv[5]=vB.y;mv[6]=vB.z;mv[7]=vB.w;mv[8]=vC.x;mv[9]=vC.y;mv[10]=vC.z;mv[11]=vC.w;mv[12]=vD.x;mv[13]=vD.y;mv[14]=vD.z;mv[15]=vD.w;
float sh=smoothstep(.45,.55,mv[15]); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.02,.027),sh); vec3 gl=vec3(0.); float gs=0.;
for(int i=0;i<15;i++){ float k=smoothstep(.12,.62,mv[i])*uG[i]; gl=mix(gl,uC[i],step(gs,k)*k); gs=max(gs,k); }
diffuseColor.rgb=mix(diffuseColor.rgb,gl,gs*.86*(1.-sh*.55));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6); totalEmissiveRadiance+=gl*gs*.42*(1.-sh*.5)+uRim*fr*(.55+uX*.9);
diffuseColor.a=mix(1.,clamp(.10+fr*.85+gs*.5,0.,1.),uX);`)};let r=this.mesh=new qi(e.g,i);r.frustumCulled=!1,r.castShadow=!0,r.receiveShadow=!0,r.add(n),r.bind(new wi(t)),this.root=n;let a=new Xt({colorWrite:!1}),o=this.pre=new qi(e.g,a);o.frustumCulled=!1,o.renderOrder=1,r.renderOrder=2,o.bind(r.skeleton,r.bindMatrix),this.w={},this.q={},this.fr={},[".L",".R"].forEach(l=>{let c=U=>this.rest[U+l],h=c("uarm"),u=c("larm"),d=c("hand"),f=u.clone().sub(h),m=d.clone().sub(u),x=W().crossVectors(f,m).normalize(),p=c("shin"),g=c("thigh"),b=c("foot"),E=p.clone().sub(g),v=b.clone().sub(p),A=W().crossVectors(E,Uu.clone().negate()).normalize(),M=c("f21"),_=c("f51"),T=c("f31").clone().add(c("f41")).multiplyScalar(.5),D=T.clone().sub(d).normalize(),C=_.clone().sub(M);C.addScaledVector(D,-C.dot(D)).normalize();let B=W().crossVectors(D,C),H=c("f33").clone().sub(c("f31"));B.dot(H)<0&&B.negate(),this.fr[l]={lu:f.length(),lf:m.length(),u:f.normalize(),f:m.normalize(),h:x,tlu:E.length(),tlf:v.length(),tu:E.normalize(),tf:v.normalize(),th:A,hd:D,k:C,pn:B,hl:T.distanceTo(d)}}),this.reset()}reset(){this.order.forEach(e=>{this.q[e]=no(),this.w[e]=this.rest[e].clone()})}set(e,t){this.q[e]=t;let n=this.par[e];return n&&(this.w[e]=this.rest[e].clone().sub(this.rest[n]).applyQuaternion(this.q[n]).add(this.w[n])),this.w[e]}at(e,t){return t.clone().sub(this.rest[e]).applyQuaternion(this.q[e]).add(this.w[e])}frame(e,t,n){return no().setFromRotationMatrix(new et().makeBasis(e,t,n))}basis(e,t){let n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return this.frame(e,W().crossVectors(n,e),n)}seg(e,t,n,i){return this.basis(n,i).multiply(this.basis(e,t).invert())}ik(e,t,n,i,r){let a=t.clone().sub(e),o=a.length(),l=(n+i)*.9985;o>l&&(a.multiplyScalar(l/o),o=l);let c=a.clone().normalize(),h=r.clone().addScaledVector(c,-r.dot(c)).normalize(),u=(n*n+o*o-i*i)/(2*o),d=Math.sqrt(Math.max(0,n*n-u*u));return{m:e.clone().addScaledVector(c,u).addScaledVector(h,d),e:e.clone().add(a),n:c,p:h}}torso(e){let t=e.rot.clone();this.q.hips=t,this.w.hips=e.pos.clone();let n=t.clone();["spine05","spine04","spine03","spine02","spine01"].forEach((o,l)=>{n=n.clone().multiply(Sn(Bi,e.bend[l])),this.set(o,n)}),this.set("neck",n.clone().multiply(Sn(Bi,e.neck||0))),this.set("head",n.clone().multiply(Sn(Bi,(e.neck||0)+(e.head||0))));let i=e.blades||0,r=e.reach||0,a=e.shrug||0;[".L",".R"].forEach(o=>{let l=o===".L"?1:-1;this.set("clav"+o,n.clone().multiply(Sn(io,l*(.36*i-.3*r))).multiply(Sn(Uu,l*(-.16*i+.12*r+.4*a)))),this.set("uarmH"+o,this.q["clav"+o]),this.set("uarm"+o,this.q["clav"+o])})}arm(e,t,n,i,r){let a=this.fr[e],o=this.w["uarm"+e],l=W(0,Iv(r)?1:-1,0),c,h;for(let M=0;M<4;M++){l.addScaledVector(n,-l.dot(n)).normalize();let _=Math.sign(W().crossVectors(a.hd,a.k).dot(a.pn)),T=W().crossVectors(l,n).multiplyScalar(_);c=t.clone().addScaledVector(l,-(a.hl-.016)).addScaledVector(T,-.027),h=this.ik(o,c,a.lu,a.lf,i),l=h.e.clone().sub(h.m).normalize().clone().addScaledVector(T,-(r.ext==null?.12:r.ext)).normalize(),this.pn=T}l.addScaledVector(n,-l.dot(n)).normalize();let u=Math.sign(W().crossVectors(a.hd,a.k).dot(a.pn)),d=W().crossVectors(l,n).multiplyScalar(u),f=h.m.clone().sub(o).normalize(),m=h.e.clone().sub(h.m).normalize(),x=W().crossVectors(h.n,h.p.clone().negate()).normalize(),p=this.seg(a.u,a.h,f,x),g=this.seg(a.f,a.h,m,x);this.set("uarm"+e,p);{let M=this.q["clav"+e],_=no().setFromUnitVectors(a.u.clone().applyQuaternion(M),f).multiply(M);this.set("uarmH"+e,M.clone().slerp(_.slerp(p,.25),.68))}this.set("larm"+e,g);let b=this.frame(l,n,W().crossVectors(l,n)).multiply(this.frame(a.hd,a.k,W().crossVectors(a.hd,a.k)).invert());this.set("larm2"+e,g.clone().slerp(b,.5)),this.set("hand"+e,b),this.w["hand"+e]=h.e.clone();let E=r.open||0,v=W().crossVectors(l,d).normalize();for(let M=2;M<=5;M++){let _=0;[1.05,1.5,.75].forEach((T,D)=>{_+=T*(1-E),this.set("f"+M+(D+1)+e,Sn(v,_).multiply(b))})}return[d.clone().multiplyScalar(.8).addScaledVector(l,.42).addScaledVector(n,-.3),d.clone().multiplyScalar(.42).addScaledVector(l,.85).addScaledVector(n,.12),l.clone().addScaledVector(n,.45).addScaledVector(d,-.12)].forEach((M,_)=>{let T=this.rest["f1"+Math.min(_+1,2)+e],D=this.rest["f1"+Math.min(_+2,3)+e],C=D.clone().sub(T).normalize().applyQuaternion(b);this.set("f1"+(_+1)+e,no().setFromUnitVectors(C,M.normalize()).multiply(b))}),h}leg(e,t,n,i,r,a){let o=this.fr[e],l=this.w["thigh"+e]=this.set("thigh"+e,this.q.hips),c=this.ik(l,t,o.tlu,o.tlf,n),h=c.m.clone().sub(l).normalize(),u=c.e.clone().sub(c.m).normalize(),d=W().crossVectors(c.n,c.p.clone().negate()).normalize(),f=this.seg(o.tu,o.th,h,d),m=this.seg(o.tf,o.th,u,d);this.set("thigh"+e,f),this.set("thighH"+e,this.q.hips.clone().slerp(f,.5)),this.set("shin"+e,m);let x=Sn(io,i).multiply(Sn(Bi,r||0));return this.set("foot"+e,x),this.w["foot"+e]=c.e.clone(),this.set("toes"+e,x.clone().multiply(Sn(Bi,a||0))),c}write(){this.order.forEach(e=>{let t=this.N[e];t.position.copy(this.w[e]),t.quaternion.copy(this.q[e])})}glow(e,t){this.u.uG.value.fill(0),Object.keys(e||{}).forEach(n=>{let i=Fu.indexOf(n);this.u.uG.value[i]=Math.abs(e[n]),this.u.uC.value[i].setHex(e[n]<0?Ip:Gt)})}},Iv=s=>s.up;function Fs(s,e,t,n){let i=new nt(new si(s,e,t),n);return i.castShadow=i.receiveShadow=!0,i}function Ap(s,e,t,n){let r=new Ss;r.moveTo(-s/2+.045,-t/2),r.lineTo(s/2-.045,-t/2),r.quadraticCurveTo(s/2,-t/2,s/2,-t/2+.045),r.lineTo(s/2,t/2-.045),r.quadraticCurveTo(s/2,t/2,s/2-.045,t/2),r.lineTo(-s/2+.045,t/2),r.quadraticCurveTo(-s/2,t/2,-s/2,t/2-.045),r.lineTo(-s/2,-t/2+.045),r.quadraticCurveTo(-s/2,-t/2,-s/2+.045,-t/2);let a=new yr(r,{depth:e-.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:4});a.rotateX(-Math.PI/2),a.translate(0,-e+.01,0);let o=new nt(a,n);return o.castShadow=o.receiveShadow=!0,o}function Lv(s,e){let t=new bt,n=new Lt({color:1447965,roughness:.55,transparent:!0}),i=new Lt({color:2830135,roughness:.4,metalness:.7,transparent:!0}),r=new Lt({color:11737098,roughness:.5,transparent:!0});t.mats=[n,i,r];let a=new bt;a.position.set(0,s,.16);let o=Ap(.29,.075,.98,n);o.position.z=-.49,a.add(o);let l=Fs(.292,.012,.98,r);l.position.set(0,-.045,-.49),a.add(l),a.rotation.x=e,t.add(a),t.back=a;let c=Ap(.29,.075,.3,n);c.position.set(0,s,.32),t.add(c);let h=Fs(.07,.06,1.24,i);h.position.set(0,.2,-.12),t.add(h),[[.42,.42],[-.72,.52]].forEach(([d,f])=>{let m=Fs(f,.05,.07,i);m.position.set(0,.03,d),t.add(m)}),[[.42,.2,0],[-.72,.2,0]].forEach(([d,f])=>{let m=Fs(.06,f,.06,i);m.position.set(0,.13,d),t.add(m)});let u=Fs(.06,s-.24,.06,i);if(u.position.set(0,.2+(s-.24)/2,.22),t.add(u),e<.35){let d=Fs(.06,Math.max(.05,s-.24+Math.sin(e)*.6),.06,i);d.position.set(0,.2+(s-.24+Math.sin(e)*.6)/2,-.44),t.add(d)}else{let d=Fs(.05,.62,.05,i);d.position.set(0,.42,-.42),d.rotation.x=-.25,t.add(d)}return t}function Rp(s){let e=document.createElement("canvas");e.width=128,e.height=256;let t=e.getContext("2d"),n=new Path2D("M64 10C92 10 106 36 104 74C102 104 92 120 92 152C92 184 98 200 94 222C90 244 76 250 64 250C48 250 36 242 34 220C32 196 40 178 38 150C36 120 24 100 24 70C24 34 40 10 64 10Z");t.shadowColor="#fff",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.22)",t.fill(n),t.lineWidth=5,t.strokeStyle="#fff",t.stroke(n),[[44,58],[88,66],[64,222]].forEach(a=>{let o=t.createRadialGradient(a[0],a[1],0,a[0],a[1],24);o.addColorStop(0,"#fff"),o.addColorStop(.35,"rgba(255,255,255,.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.arc(a[0],a[1],24,0,7),t.fill()});let i=new nt(new ri(.17,.34),new Xt({map:new ii(e),color:s,transparent:!0,depthWrite:!1,blending:Rs}));i.rotation.x=-Math.PI/2;let r=new bt;return r.add(i),r.m=i.material,r}function Hr(s,e){let t=new bt,n=new Xt({color:s,transparent:!0,opacity:.95,depthTest:!1}),i=new nt(new _n(.008,.008,e,12),n),r=new nt(new ga(.026,.055,20),n);return i.position.y=-e/2,r.position.y=.02,i.renderOrder=r.renderOrder=8,t.add(i,r),t.m=n,t}var to=(s,e)=>s.quaternion.setFromUnitVectors(io,e.clone().normalize());function Cp(s){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=s?"#2ee66f":"#ff3b22",i=t.createRadialGradient(64,64,10,64,64,62);i.addColorStop(0,s?"rgba(46,230,111,.5)":"rgba(255,59,34,.5)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.strokeStyle=n,t.lineWidth=13,t.lineCap=t.lineJoin="round",t.beginPath(),s?(t.moveTo(36,66),t.lineTo(56,86),t.lineTo(94,44)):(t.moveTo(42,42),t.lineTo(86,86),t.moveTo(86,42),t.lineTo(42,86)),t.stroke();let r=new _s(new Xi({map:new ii(e),transparent:!0,depthTest:!1}));return r.scale.set(.17,.17,1),r.renderOrder=12,r}function Pp(s){let e=[[.035,.605],[.055,.622],[.12,.602],[.165,.588],[.15,.565],[.125,.53],[.085,.455],[.06,.45],[.042,.5],[.035,.56]].map(o=>new ce(o[0]*s,o[1])),t=new Ss(e),n=new yr(t,{depth:.006,bevelEnabled:!0,bevelSize:.005,bevelThickness:.004,bevelSegments:3}),i=n.attributes.position;for(let o=0;o<i.count;o++){let l=Math.abs(i.getX(o));i.setZ(o,i.getZ(o)-.092+Math.max(0,l-.05)*.42)}n.computeVertexNormals();let r=new nt(n,new Xt({color:Gt,transparent:!0,opacity:.85,depthTest:!1}));r.renderOrder=6;let a=new Ki(new _a(n,40),new Ri({color:16777215,transparent:!0,opacity:.8,depthTest:!1}));return a.renderOrder=7,r.add(a),r.e=a,r}var Dv={bench:{kind:"bench",ang:0,top:.43},incline:{kind:"bench",ang:.52,top:.43},decline:{kind:"bench",ang:-.24,top:.47},floor:{kind:"bench",ang:0,top:0,floor:!0},skull:{kind:"bench",ang:0,top:.43,skull:!0},squat:{kind:"squat",st:.21,yaw:24,dep:.4,lean:34},sumo:{kind:"squat",st:.39,yaw:42,dep:.46,lean:18},lunge:{kind:"lunge"},deadlift:{kind:"hang",st:.13,yaw:8,p0:4,p1:58,b1:.24,k:1},rdl:{kind:"hang",st:.13,yaw:6,p0:3,p1:66,b1:.48,k:.28},rack:{kind:"hang",st:.13,yaw:8,p0:4,p1:44,b1:.5,k:.6},hex:{kind:"hang",st:.13,yaw:6,p0:3,p1:46,b1:.24,k:1,hex:!0},row:{kind:"row",st:.15,yaw:8,p:60},pendlay:{kind:"row",st:.15,yaw:8,p:74,floor:!0},urow:{kind:"row",st:.15,yaw:8,p:52,under:!0},press:{kind:"press",st:.14,yaw:8},pushpress:{kind:"press",st:.15,yaw:10,dip:.09},behind:{kind:"press",st:.14,yaw:8,behind:!0},curl:{kind:"curl",st:.13,yaw:8},rcurl:{kind:"curl",st:.13,yaw:8,over:!0},drag:{kind:"curl",st:.13,yaw:8,drag:!0},shrug:{kind:"shrug",st:.12,yaw:6,hex:!0},carry:{kind:"shrug",st:.1,yaw:4,hex:!0,walk:!0}},Fn=.074;function Lp(s,e,t){let n=Object.assign({},Dv[e.lift]),i=e.x,r={dead:!1,step:0,t:0,T:0,play:!0,last:0,raf:0,ready:!1,user:!1},a;try{a=new Nr({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}a.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),a.shadowMap.enabled=!0,a.shadowMap.type=wr,a.toneMapping=Ps,a.toneMappingExposure=1.12,a.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block",s.appendChild(a.domElement);let o=new bi,l=new Vt(32,1,.05,30),c=new ns(a);o.environment=c.fromScene(new kr,.04).texture,o.environmentIntensity=.5;let h=new Ni(16777215,2.1);h.position.set(1.4,3.2,1.8),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-1.5,right:1.5,top:1.8,bottom:-1.3,near:.5,far:7}),h.shadow.bias=-6e-4,h.shadow.normalBias=.012,o.add(h);let u=new Cn(Nu,9,7);u.position.set(-2.1,1.5,-1.3),o.add(u);let d=new Cn(3117055,12,7);d.position.set(2.1,1.5,-1.3),o.add(d);let f=new nt(new ri(9,9),new Es({opacity:.5}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,o.add(f);let m=new Da(6,24,2837104,1581615);m.material.transparent=!0,m.material.opacity=.5,m.position.y=.001,o.add(m);let x=new Br(l,a.domElement);x.enablePan=!1,x.enableDamping=!0,x.minDistance=.9,x.maxDistance=6.5,x.addEventListener("start",()=>{r.user=!0});let p=e.bar==="hex"?"hex":e.bar,g=Lu(p);o.add(g);let b=[];g.traverse(z=>{z.name==="plate"&&b.push(z)});let E=n.kind==="bench"&&!n.floor?Lv(n.top,n.ang):null;E&&o.add(E);let v=new bt;o.add(v);let A=[Rp(Gt),Rp(Gt)],M=[Hr(Gt,.16),Hr(Gt,.16)],_=[Pp(1),Pp(-1)],T=[Hr(Gt,.1),Hr(Gt,.1),Hr(Gt,.1),Hr(Gt,.1)],D=Cp(!0),C=Cp(!1);v.add(...A,...M,..._,...T,D,C);let B=Array.from({length:17},()=>{let z=new nt(new vr(.0135,16,12),new Xt({color:Gt,transparent:!0,depthTest:!1}));return z.renderOrder=6,v.add(z),z}),H=Array.from({length:26},()=>{let z=new nt(new vr(.008,8,6),new Xt({color:16777215,transparent:!0,depthTest:!1}));return z.renderOrder=5,v.add(z),z}),U=Os(W(0,0,0),W(0,1,0),.004,Gt);v.add(U);let V=Os(W(0,0,0),W(0,1,0),.004,Gt);v.add(V);let J=new Xt({color:Gt,transparent:!0,opacity:.55,side:yn,depthTest:!1}),ne=[0,1].map(()=>{let z=new nt(new Pt,J);return z.renderOrder=6,v.add(z),z}),q={},ee=(z,P,O,j)=>{let te=z+P;q[te]||(q[te]=Us(z,P,j||.075),v.add(q[te]));let R=q[te];return R.visible=!0,R.position.copy(O),R},I=null;function ie(){let z=s.clientWidth,P=s.clientHeight;!z||!P||(a.setSize(z,P,!1),l.aspect=z/P,l.updateProjectionMatrix())}let me=new ResizeObserver(ie);me.observe(s),ie(),Pv(e.data||"body3d.bin").then(z=>{r.dead||(I=new Bu(z),o.add(I.mesh,I.pre),r.ready=!0,s.setAttribute("data-ready","1"))}).catch(z=>{console.error(z),s.setAttribute("data-failed","1")});let ve=z=>e.bar==="hex"?W(0,0,1):W(1,0,0).multiplyScalar((z===".L"?1:-1)*(e.grip==="under"?-1:1)),He=z=>{z(".L",1),z(".R",-1)},X=W(0,1,0);function Me(z,P){let O=-Math.PI/2,j=P.arch,te=Ht(2,n.floor?16:44,j)*mn,R=n.floor?0:n.top,G=.004,Y=Le=>{let Oe={rot:Sn(Bi,O+Le),pos:W(0,0,.17),bend:[.2,.22,.24,.2,.14].map(Ut=>-te*Ut),blades:P.blades,reach:P.reach,neck:.12+te*.55,head:.16};I.torso(Oe);let Je=Math.min(I.at("hips",W(.085,.055,-.076)).y,I.at("hips",W(.085,.09,-.072)).y,I.at("hips",W(.085,.02,-.07)).y),mt=Math.min(I.at("spine01",W(.07,.54,-.094)).y,I.at("spine01",W(.07,.6,-.082)).y,I.at("spine01",W(.07,.49,-.088)).y);return{o:Oe,h1:Je,h2:mt}},Q=-.4,le=1,re;for(let Le=0;Le<18;Le++){let Oe=(Q+le)/2;re=Y(Oe),re.h2-re.h1>0?le=Oe:Q=Oe}if(re.o.pos.y=R+G-re.h1+(P.lift||0)*.13,P.lift&&(re.o.rot=Sn(Bi,O+(Q+le)/2+P.lift*-.3),re.o.bend=re.o.bend.map(Le=>Le-P.lift*.05),I.torso(re.o),re.o.pos.y+=R+G-Math.min(I.at("spine01",W(.07,.6,-.082)).y,I.at("spine01",W(.07,.54,-.094)).y)),n.ang){let Le=W(0,R,.16),Oe=Sn(Bi,n.ang),Je=re.o.pos.clone().sub(Le);Je.z=-.02,re.o.pos=Je.applyQuaternion(Oe).add(Le),re.o.rot=Oe.multiply(re.o.rot)}I.torso(re.o);let Pe=I.w["uarm.L"].clone().add(I.w["uarm.R"]).multiplyScalar(.5),he=I.at("spine01",W(0,.47,.135)),Ze=W(0,1,0),Ie=W(0,Pe.y+.565,Pe.z+0),xe=W(0,he.y+.02,he.z);n.floor&&(xe=W(0,Math.max(he.y+.09,.36),he.z-.03)),n.skull&&(Ie=W(0,Pe.y+.56,Pe.z-.02),xe=W(0,Pe.y+.17,Pe.z-.34)),X.copy(Ie).lerp(xe,z),n.skull||(X.z=Ht(Ie.z,xe.z,Math.pow(z,.85)));let st=Ht(52,88,P.flare||0)*mn;He((Le,Oe)=>{let Je=n.skull?W(Oe*.05,1,.55):W(Oe*Math.sin(st)*1,-.55,Math.cos(st)*1);I.arm(Le,W(Oe*(p==="ez"?.155:i),X.y,X.z),ve(Le),Je,{up:!0})});let At=P.feet,ke=I.w.hips.z;He((Le,Oe)=>{let Je=W(Oe*.31,Fn,ke+(n.floor?.42:.35)),mt=Oe*16*mn,Ut=0,rn=W(Oe*.32,1,.55);n.ang<0&&(Je=W(Oe*.12,n.top-.3,ke+.63));let Pn=W(Oe*.2,.36,ke+.62);Je=Je.clone().lerp(Pn,1-At),Ut=(1-At)*-.5+(n.ang<0?.2:0);let Bn=I.leg(Le,Je,rn,mt*At,Ut)})}let Ae=.055;function Ue(z,P,O,j,te){He((R,G)=>{let Y=O*mn,Q=Ht(.05,P,z.feet==null?1:z.feet),le=Ht(0,Y,z.feet==null?1:z.feet),re=te||0;I.leg(R,W(G*Q,Fn,j-Ae),W(G*(Math.sin(le)-re*.72),0,Math.cos(le)),G*le)})}function pe(z,P,O,j,te){let R=j.round||0;I.torso(Object.assign({rot:Sn(Bi,O-R*.35),pos:W(0,z,P),bend:[0,0,0,0,0].map((G,Y)=>R*[.2,.24,.26,.24,.16][Y]-(j.over||0)*[.16,.14,.1,.03,0][Y]+(j.brace||0)*0),blades:j.blades||0,reach:j.reach||0,shrug:j.shrug||0,neck:-O*.32+R*.2,head:-O*.2},te||{}))}let Ne=()=>I.fr[".L"].tlu+I.fr[".L"].tlf;function xt(z,P){let O=Fn+Math.sqrt(Math.pow(Ne()*.996,2)-Math.pow(n.st-.11,2)),j=Ht(O,n.dep,z),te=Ht(4,n.lean,z)*mn,R=0,G=()=>(pe(j,R,te,{...P,blades:.75}),I.at("spine01",W(0,.635,-.115))),Y=G();R-=Y.z,Y=G(),X.copy(Y),He((Q,le)=>I.arm(Q,W(le*i,X.y,X.z),ve(Q),W(le*.35,-1,-.45),{up:!0,ext:.3})),Ue(P,n.st,n.yaw,0,(P.cave||0)*z)}function qe(z,P){let O=P.feet==null?1:P.feet,j=Ht(.02,.1,O),te=Ht(Fn+Ne()*.93,.47,z);pe(te,-.03,3*mn,{...P,blades:.75}),X.copy(I.at("spine01",W(0,.635,-.115))),He((Y,Q)=>I.arm(Y,W(Q*i,X.y,X.z),ve(Y),W(Q*.35,-1,-.45),{up:!0,ext:.3})),I.leg(".L",W(j,Fn,.38-0),W(.02-(P.cave||0)*z*.8,.1,1),2*mn),I.leg(".R",W(-j,Fn+.075,-.42),W(-.02,-.4,1),0,.72,-.72)}function it(z,P,O,j,te,R){pe(0,0,z,te);let G=I.w["uarm.L"].clone(),Y=I.fr[".L"],Q=(Y.lu+Y.lf)*.994+Y.hl-.016-(R||0),le=Math.abs(G.x-P),re=n.hex||te.straight?0:.045*Math.min(1,z),Pe=Math.sqrt(Math.max(.01,Q*Q-le*le-re*re));return W(0,O+Pe-G.y,j+re-G.z)}function ht(z,P){let O=Ht(n.p0,n.p1,z)*mn,j=p==="hex"?.31:i,te=p==="hex"?0:Ht(.035,.012,z),R=Fn+Ne()*.997,G=p==="hex"?-0:Ht(.075,0,Ou(z*1.2,0,1)),Y;pe(R,0,n.p0*mn,P);let Q=I.w["uarm.L"].y,le=I.fr[".L"],re=Q-(le.lu+le.lf)*.994-le.hl+.016+.02,Pe=Ht(re,n.b1,z);Y=it(O,j,Pe,G,P),Y.y=Math.min(Y.y,R-.001),pe(Y.y,Y.z,O,P),X.set(0,Pe,G),He((he,Ze)=>I.arm(he,W(Ze*j,X.y,X.z),ve(he),W(Ze*.5,0,-1),{ext:0})),Ue(P,n.st,n.yaw,0,0)}function oe(z,P){let O=n.p*mn,j=n.floor?.235:.45,te=it(O,i,j,.03,{...P,reach:.35,straight:1});te.y=Math.min(te.y,Fn+Ne()*.93),pe(te.y,te.z,O,{...P,blades:(1-z)*.9,reach:z*.35});let R=I.at(e.grip==="under"?"spine03":"spine02",e.grip==="under"?W(0,.3,.15):W(0,.4,.15)),G=W(0,I.w["uarm.L"].y-(I.fr[".L"].lu+I.fr[".L"].lf)*.985-I.fr[".L"].hl+.03,.03);X.set(0,Ht(R.y-.02,G.y,z),Ht(R.z,G.z,z)),He((Y,Q)=>I.arm(Y,W(Q*i,X.y,X.z),ve(Y),W(Q*(e.grip==="under"?.3:.75),.5,-1),{ext:0})),Ue(P,n.st,n.yaw,0,0)}function ge(z,P){let O=n.dip&&P.dip?P.dip*n.dip:0,j=Fn+Ne()*.997-O;pe(j,0,-(P.over||0)*.16,{...P,blades:n.behind?.7:.25});let te=I.w["uarm.L"],R=W(0,te.y+.575,n.behind?-.02:0),G=n.behind?W(0,te.y+.13,-.1):W(0,te.y+.045,te.z+.155);X.copy(R).lerp(G,z),n.behind||(X.z+=Math.sin(z*Math.PI)*.045),X.z-=(P.over||0)*-.05*(1-z),He((Y,Q)=>I.arm(Y,W(Q*i,X.y,X.z),ve(Y),n.behind?W(Q*1,-.6,-.1):W(Q*.55,-1,.55),{up:!0})),Ue(P,n.st,n.yaw,.02,0)}function de(z,P){pe(Fn+Ne()*.997,0,-(P.over||0)*.14,{...P,blades:.35});let O=I.w["uarm.L"].clone(),j=I.fr[".L"],te=Ht(n.drag?128:132,6,z)*mn,R=n.drag?.5*Math.sin((1-z)*1.4):.04+(P.over||0)*-.35*(1-z),G=W(0,-Math.cos(R),-Math.sin(R)),Y=W(0,-Math.cos(te-R),Math.sin(te-R));X.copy(O).addScaledVector(G,j.lu*.985).addScaledVector(Y,j.lf+j.hl-.016),X.x=0,n.drag&&(X.z=Math.max(X.z,.13)),X.z+=.02,He((Q,le)=>I.arm(Q,W(le*(p==="ez"?.155:i),X.y,X.z),ve(Q),W(le*.25,-.25,-1),{ext:0})),Ue(P,n.st,n.yaw,.02,0)}function Re(z,P){let O=n.walk?r.T*2.6:0,j=Fn+Ne()*(n.walk?.975:.997);pe(j,0,2*mn+(P.over||0)*-.1,{...P,shrug:n.walk?0:1-z,blades:.3});let te=I.fr[".L"],R=I.w["uarm.L"];X.set(0,R.y-Math.sqrt(Math.pow((te.lu+te.lf)*.99+te.hl-.016,2)-Math.pow(.31-R.x,2)),0),He((G,Y)=>I.arm(G,W(Y*.31,X.y,X.z),ve(G),W(Y*.4,0,-1),{ext:0})),!n.walk||P.still?Ue(P,n.st,n.yaw,.02,0):He((G,Y)=>{let Q=O+(Y>0?0:Math.PI),le=Math.sin(Q)*.2,re=Math.max(0,Math.cos(Q))*.07;I.leg(G,W(Y*n.st,Fn+re,le),W(Y*.05,0,1),Y*.06,re*3)})}let ye={bench:Me,squat:xt,lunge:qe,hang:ht,row:oe,press:ge,curl:de,shrug:Re}[n.kind],Te={bench:n.skull?{triceps:-1}:{pecs:-1,delts:-.75,triceps:-.85},squat:{quads:-1,glutes:-1,lowback:-.5},lunge:{quads:-1,glutes:-.95},hang:e.lift==="rdl"?{hams:-1,glutes:-.95,lowback:-.6}:{glutes:-1,hams:-.9,lowback:-.8,quads:-.6,lats:-.5},row:{lats:-1,blades:-1,biceps:-.6},press:{delts:-1,triceps:-.85,traps:-.5},curl:e.lift==="rcurl"?{forearms:-1,biceps:-.6}:{biceps:-1,forearms:-.5},shrug:n.walk?{forearms:-1,traps:-.8,abs:-.7,calves:-.6}:{traps:-1,forearms:-.6}}[n.kind],ae=n.kind==="bench",Ce=ae&&!n.floor&&!n.ang,$e=e.steps||(ae?n.ang<0||n.skull?["feet","blades","rep","avoid"]:["feet","blades","arch","elbows","rep","avoid"]:n.kind==="squat"?["feet","brace","knees","rep","avoid"]:n.kind==="lunge"?["feet","brace","rep","avoid"]:n.kind==="hang"?["feet","spine","lats","rep","avoid"]:n.kind==="row"?["feet","spine","blades","rep","avoid"]:n.kind==="curl"?["feet","glutes","rep","avoid"]:n.kind==="shrug"?["feet","glutes","rep","avoid"]:["feet","glutes","rep","avoid"]),ut={feet:5.6,blades:5.8,arch:6.4,elbows:6.2,rep:8,avoid:5.6,brace:5,knees:6,spine:6,lats:5.4,glutes:5.4},N=n.kind==="shrug"?2.6:3.6,St=(z,P)=>{let O=z%P/P;return O<.46?sn(O/.46):O<.54?1:1-sn((O-.54)/.4)},tt=z=>{let P=z%4;return P<1.4?sn(P/1.4):P<2.5?1:1-sn((P-2.5)/1.1)},je=(z,P)=>[z,P];function fe(z){if(ae){let j=(n.floor?.22:.56)+Math.max(0,Math.sin(n.ang))*.22;return{feet:je(W(1.5,1.05,2),W(0,.28,.42)),blades:je(W(.22,-1.8,-.75),W(0,j-.04,-.2)),arch:je(W(2.45,j+.12,-.02),W(0,j+.02,-.02)),elbows:je(W(.001,2.9,-.55),W(0,j,-.3)),rep:je(W(1.75,1.35,-2),W(0,j+.08,-.12)),avoid:je(W(2.45,j+.2,.35),W(0,j,.05))}[z]}let P={feet:je(W(1,1.15,1.95),W(0,.32,.05)),brace:je(W(1.5,1.35,2.4),W(0,1,0)),knees:je(W(.5,.95,3),W(0,.68,0)),rep:je(W(1.95,1.45,2.7),W(0,.92,.02)),avoid:n.kind==="squat"||n.kind==="lunge"?je(W(.35,.95,3.1),W(0,.7,0)):je(W(3.3,1.1,.7),W(0,.9,.02)),spine:je(W(3,1.05,.55),W(0,.78,0)),lats:je(W(1.7,1.15,-2.1),W(0,.8,0)),blades:je(W(1,2.1,-1.95),W(0,.9,.05)),glutes:je(W(2.9,1.15,-.95),W(0,.98,0))}[z];return n.kind==="press"&&z==="rep"&&(P[1].y=1.12),P}let yt=()=>{v.children.forEach(z=>{z.visible=!1})},We=(z,P,O,j,te)=>{z.visible=!0;let R=O.clone().sub(P);z.position.copy(P),z.quaternion.setFromUnitVectors(io,R.clone().normalize()),z.scale.set(1,R.length(),1),eo(z,j,te??1)},ze=()=>{let z=["hips","spine05","spine04","spine03","spine02","spine01","neck","head"].map(P=>I.w[P].clone().add(W(0,0,-.03).applyQuaternion(I.q[P])));return new Ji(z)};function w(z,P,O,j,te){let G=[],Y=O.clone().normalize(),Q=j.clone().normalize(),le=Y.angleTo(Q),re=W().crossVectors(Y,Q).normalize();for(let Pe=0;Pe<22;Pe++){let he=Y.clone().applyAxisAngle(re,le*Pe/22),Ze=Y.clone().applyAxisAngle(re,le*(Pe+1)/22);[P,P.clone().addScaledVector(he,te),P.clone().addScaledVector(Ze,te)].forEach(Ie=>G.push(Ie.x,Ie.y,Ie.z))}z.geometry.dispose(),z.geometry=new Pt,z.geometry.setAttribute("position",new pt(G,3)),z.visible=!0}let y=0,k={};function ue(z){if(!I)return;let P=$e[r.step],O=r.t,j=.5+.5*Math.sin(r.T*4.2);yt();let te={arch:1,blades:1,feet:1,reach:0},R=ae?0:n.kind==="hang"||n.kind==="row"||n.kind==="curl"||n.kind==="shrug"||n.kind==="press"?1:0,G=0,Y={},Q=!1,le=!1,re=null,Pe=0;if(ae&&(n.ang<0||n.skull)&&(te.arch=.45),P==="feet"){te.feet=sn((O-.7)/1.5),ae?(te.arch=.35,te.blades=.4):n.kind==="hang"&&(R=0),Y={feet:.55+.45*j,calves:ae?.5:0,quads:ae?.35:0},le=O>2.5;let ke=sn((O-1.2)/.8);r.after=()=>{if([".L",".R"].forEach((Le,Oe)=>{let Je=I.w["foot"+Le],mt=A[Oe],Ut=Oe?-1:1;if(n.ang<0)return;let rn=ae?Ut*16*mn*te.feet:n.kind==="lunge"?0:Ut*n.yaw*mn*te.feet;mt.visible=!0;let Pn=W(0,0,.052).applyAxisAngle(io,rn);mt.position.set(Je.x+Pn.x,.004,Je.z+Pn.z),n.kind==="lunge"&&Oe&&(mt.position.z+=.05),mt.rotation.set(0,rn+Math.PI,0),mt.children[0].scale.x=-Ut,mt.m.opacity=ke*(.75+.25*j);let Bn=M[Oe];Bn.visible=O>2.4,Bn.position.set(Je.x+Ut*.15,.03+.035*j,Je.z+.05),to(Bn,W(0,-1,0))}),O>2.3)if(ae)ee(n.ang<0?"LOCK YOUR LEGS IN":"WHOLE FOOT FLAT","#2ee66f",W(0,n.ang<0?.12:.13,I.w["foot.L"].z+(n.ang<0?0:.32)),.072);else if(n.kind!=="lunge"){let Le=I.w["foot.L"].x;We(U,W(-Le,.012,.24),W(Le,.012,.24),Du,.9),ee(e.stance||"HIP WIDTH","#3fa9ff",W(0,.05,.38),.075)}else[.1,-.1].forEach((Le,Oe)=>We(Oe?V:U,W(Le,.012,-.62),W(Le,.012,.66),Du,.8)),ee("TWO RAILS","#3fa9ff",W(0,.05,.72),.075);re=I.w["shin.L"].clone().add(W(.2,.18,0))}}if(P==="blades"){let ke=sn((O-1.1)/1.5),Le=O<4.4?ke:1;te.blades=Le,te.reach=1-Le,G=1,Pe=1,Y={blades:.5*Le},le=O>2.9,n.kind==="row"&&(R=1-ke),ae&&(te.arch=.4+.6*Le),r.after=()=>{let Oe=I.q.spine01;[0,1].forEach(Je=>{let mt=Je?-1:1,Ut=_[Je];Ut.visible=!0,Ut.quaternion.copy(Oe).multiply(Sn(Uu,mt*(.2*(1-Le)-.05*Le)));let rn=W(mt*Ht(.045,-.012,Le),Ht(.03,-.028,Le),Ht(.012,-.004,Le));Ut.position.copy(I.w.spine01).add(rn.sub(I.rest.spine01).applyQuaternion(Oe)),Ut.material.opacity=.62+.3*j,Ut.material.color.setHex(Le>.6?Gt:16756768);let Pn=T[Je],Bn=T[Je+2];Pn.visible=Bn.visible=O>.8;let Gr=(so,ro)=>I.w.spine01.clone().add(W(mt*so,ro,-.13).sub(I.rest.spine01).applyQuaternion(Oe)),ss=.02*j;Pn.position.copy(Gr(.215-ss,.53)),to(Pn,W(-mt,0,0).applyQuaternion(Oe)),Bn.position.copy(Gr(.095,.415-ss)),to(Bn,W(0,-1,0).applyQuaternion(Oe))}),re=I.w.spine01.clone().add(W(.42,.1,-.05)),O>1&&ee("BACK AND DOWN","#2ee66f",ae?I.at("spine03",W(0,.25,-.2)):I.at("spine01",W(0,.72,-.2)).add(W(0,.12,0)),.07)}}if(P==="arch"){let ke=sn((O-1.2)/1.8);te.arch=ke,te.blades=1,G=.75,Pe=.45,Y={glutes:.8*ke,blades:.8*ke},le=O>3.3,r.after=()=>{let Le=ze();B.forEach((Je,mt)=>{Je.visible=!0,Je.position.copy(Le.getPoint(mt/(B.length-1)*.9)),Je.scale.setScalar(1+.25*j),Je.material.color.setHex(ke>.5?Gt:16756768)});let Oe=I.at("spine04",W(0,.27,-.05));if(O>2){ee("SMALL GAP HERE","#2ee66f",W(0,Oe.y-(n.floor?-.42:.25),Oe.z+.02),.078);let Je=T[0];Je.visible=!0,Je.position.set(0,Oe.y-.012-.02*j,Oe.z),to(Je,W(0,1,0))}if(O>3){let Je=I.at("hips",W(0,.06,-.08));M[0].visible=!0,M[0].position.set(0,Je.y+.34-.03*j,Je.z+.02),to(M[0],W(0,-1,0)),ee("HIPS STAY DOWN","#3fa9ff",W(0,Je.y+.6,Je.z+.1),.078)}re=I.at("spine01",W(0,.62,.3))}}if(P==="elbows"){R=.93;let ke=sn((O-.8)/.7)*(1-sn((O-2.5)/.8));te.flare=ke,Q=ke>.45,le=!Q&&O>3.2,Y=Q?{delts:-1}:{pecs:.4,triceps:.6},r.after=()=>{J.color.setHex(Q?Nu:Gt),[".L",".R"].forEach((Le,Oe)=>{let Je=I.w["uarm"+Le].clone(),mt=I.w["larm"+Le].clone().sub(Je);mt.y=0,Je.y+=.1,w(ne[Oe],Je,W(0,0,1),mt,.23)}),ee(Q?"TOO WIDE":"45 TO 70 DEGREES",Q?"#ff3b22":"#2ee66f",W(0,X.y+.05,I.w["uarm.L"].z+(n.ang>0?.3:.38)),.085),re=W(0,X.y+.1,I.w.head.z-.3)}}if(P==="rep"){if(R=e.pause?tt(O):ae||n.kind==="squat"||n.kind==="lunge"?St(O,N):(n.kind==="press",1-St(O,N)),te.dip=n.dip?Math.max(0,Math.sin(Ou(O%N/N/.2,0,1)*Math.PI)):0,n.dip){let Le=O%N/N;R=Le<.2?1:1-St((Le-.2)/.8*N,N)}let ke=ae||n.kind==="squat"||n.kind==="lunge"?R:1;Object.keys(Te).forEach(Le=>{Y[Le]=Te[Le]*(.55+.45*ke)}),(n.kind==="press"||n.kind==="curl"||n.kind==="row")&&(te.blades=1),r.trail=r.trail||[],r.after=()=>{n.walk||(r.trail.push(X.clone()),r.trail.length>90&&r.trail.shift(),H.forEach((Le,Oe)=>{let Je=r.trail[Math.floor(Oe/H.length*r.trail.length)];Je&&(Le.visible=!0,Le.position.copy(Je),Le.position.x=ae?0:p==="hex"?.6:.62,Le.material.opacity=Oe/H.length*.9)}))}}else r.trail=null;if(P==="avoid"){let ke=sn((O-.9)/1)*(1-sn((O-3.6)/.8));Q=ke>.4,le=!Q&&O>4.2;let Le="";ae?(R=.55,te.lift=n.ang<0||n.skull?0:ke,te.flare=n.ang<0||n.skull?ke:0,Le=n.ang<0||n.skull?"ELBOWS FLARED":"HIPS OFF THE "+(n.floor?"FLOOR":"BENCH"),Q&&(Y={[te.lift?"glutes":"delts"]:-1,lowback:-1})):n.kind==="squat"||n.kind==="lunge"?(R=.85,te.cave=ke,Le="KNEES CAVING IN",Q&&(Y={quads:-.9})):n.kind==="hang"||n.kind==="row"?(R=n.kind==="row"?1:.8,te.round=ke,Le="ROUNDED BACK",Q&&(Y={lowback:-1,blades:-.8})):(te.over=ke,R=n.kind==="press"?.15:n.kind==="curl"?.35:1,Le="LEANING BACK",Q&&(Y={lowback:-1})),r.after=()=>{let Oe=I.w.spine03;if(Q&&ee(Le,"#ff3b22",W((ae||n.kind==="squat"||n.kind==="lunge",0),ae?Oe.y+.46:n.kind==="squat"||n.kind==="lunge"?.12:Oe.y+.5,ae?.25:n.kind==="squat"||n.kind==="lunge"?.55:-.42),ae?.09:.11),!ae&&n.kind!=="squat"&&n.kind!=="lunge"){let Je=ze();B.forEach((mt,Ut)=>{mt.visible=!0,mt.position.copy(Je.getPoint(Ut/(B.length-1)*.9)),mt.material.color.setHex(Q?Nu:Gt),mt.scale.setScalar(1)}),he=.55}re=ae?W(0,Oe.y+.5,-.45):I.w.head.clone().add(W(.32,.2,0))},!ae&&n.kind!=="squat"&&n.kind!=="lunge"&&(G=.55)}if(P==="brace"&&(Y={abs:.6+.4*j,lowback:.6+.3*j},le=O>2.6,r.after=()=>{ee("BIG BREATH, BRACE","#2ee66f",W(0,1.02,.42),.085),re=I.w.head.clone().add(W(.32,.12,0))}),P==="knees"&&(R=sn((O-.6)/1.6),Y={quads:.8,glutes:.7},le=O>2.6,r.after=()=>{[".L",".R"].forEach((ke,Le)=>{let Oe=I.w["shin"+ke],Je=I.w["foot"+ke],mt=(Le?-1:1)*n.yaw*mn,Ut=W(Math.sin(mt),0,Math.cos(mt)).multiplyScalar(.2).add(Je);Ut.y=.02;let rn=Oe.clone().add(W(Math.sin(mt),0,Math.cos(mt)).multiplyScalar(.075));We(Le?V:U,Ut,rn,Gt,.95)}),O>1.8&&ee("KNEES FOLLOW YOUR TOES","#2ee66f",W(0,.1,.5),.075),re=I.w.head.clone().add(W(.35,.1,0))}),P==="spine"){G=.7;let ke=1-sn((O-.8)/1.4);te.round=ke*.9,le=O>2.7,R=n.kind==="row"?1:.92,Y={lowback:.6*(1-ke)},r.after=()=>{let Le=ze();if(B.forEach((Oe,Je)=>{Oe.visible=!0,Oe.position.copy(Le.getPoint(Je/(B.length-1)*.86)),Oe.scale.setScalar(1+.25*j),Oe.material.color.setHex(ke<.4?Gt:16756768)}),O>1.8){let Oe=I.at("spine02",W(0,.42,-.24));ee("LONG, FLAT BACK","#2ee66f",Oe.add(W(0,.16,0)),.1),n.kind==="hang"&&p!=="hex"&&(We(U,W(0,0,0),W(0,1.15,0),Du,.55),ee("BAR OVER MID-FOOT","#3fa9ff",W(0,.42,.55),.09))}re=I.w.head.clone().add(W(0,.3,.1))}}if(P==="lats"&&(R=1,te.blades=sn((O-1)/1)*.55,Y={lats:.6+.4*j,abs:.5},le=O>2.6,r.after=()=>{ee("SQUEEZE YOUR ARMPITS","#2ee66f",I.w.spine01.clone().add(W(0,.36,0)),.085),re=I.w.spine01.clone().add(W(.4,.2,0))}),P==="glutes"){let ke=1-sn((O-.9)/1.2);te.over=ke*.9,Y={glutes:(1-ke)*(.7+.3*j),abs:(1-ke)*(.7+.3*j)},le=O>2.6,r.after=()=>{ee("GLUTES TIGHT, RIBS DOWN","#2ee66f",W(0,1.12,-.5),.075),re=I.w.head.clone().add(W(.3,.12,0))}}let he=G;n.walk&&P!=="rep"&&(te.still=1),ye(R,te),r.after&&r.after(),r.after=null,D.visible=le&&!!re,C.visible=Q&&!!re,re&&(D.position.copy(re),C.position.copy(re));let Ze=1-Math.pow(.002,z);y=Ht(y,G,Ze),I.u.uX.value=y,I.pre.visible=y>.02,I.mat.depthWrite=y<.5,I.mesh.castShadow=y<.6,r.gh=Ht(r.gh||0,Pe,Ze),E&&E.mats.forEach(ke=>{ke.opacity=1-.86*r.gh,ke.depthWrite=r.gh<.3}),Fu.forEach((ke,Le)=>{let Oe=Y[ke]||0;k[ke]=Ht(k[ke]||0,Math.abs(Oe),Ze),I.u.uG.value[Le]=k[ke],Oe&&I.u.uC.value[Le].setHex(Oe<0?Ip:Gt)}),I.write(),g.position.copy(X);let Ie=(P==="arch"||P==="spine"||P==="glutes"||P==="avoid"&&n.kind!=="squat"&&n.kind!=="lunge")&&!r.user;b.forEach(ke=>{ke.visible=!(Ie&&ke.position.x>0)&&!(P==="blades"&&ae)}),m.visible=!(P==="blades"&&ae);let xe=fe(P),st=1-Math.pow(.01,z),At=Math.max(1,.98/l.aspect);if(!r.user){let ke=xe[0].clone().sub(xe[1]).multiplyScalar(At).add(xe[1]);ke.x+=Math.sin(r.T*.45)*.09,l.position.lerp(ke,st),x.target.lerp(xe[1],st)}}{let z=fe($e[0]);l.position.copy(z[0]),x.target.copy(z[1])}function se(z){if(r.dead)return;let P=r.last?Math.min(.05,(z-r.last)/1e3):.016;r.last=z,r.ready&&r.play&&(r.T+=P,r.t+=P,r.t>=ut[$e[r.step]]&&_e((r.step+1)%$e.length)),ue(P),x.update(),a.render(o,l),r.raf=requestAnimationFrame(se)}function _e(z){r.step=z,r.t=0,r.user=!1,r.trail=null,t&&t(z)}return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(r.play=!1,r.t=3.2),r.raf=requestAnimationFrame(se),{steps:$e,go(z){_e(z),r.play||(r.t=3.2)},play(z){r.play=z},get playing(){return r.play},get step(){return r.step},test(z,P){r.play=!1,r.step=z,r.t=P,r.T=P,r.user=!1;for(let O=0;O<70;O++)ue(.05);x.update(),a.render(o,l)},end(){r.dead=!0,cancelAnimationFrame(r.raf),me.disconnect(),x.dispose(),a.dispose(),c.dispose(),a.domElement.remove()}}}window.RS_FORM={mount:Ep,mountBody:Lp};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
