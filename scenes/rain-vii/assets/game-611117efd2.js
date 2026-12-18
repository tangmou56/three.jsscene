(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gh=0,Bl=1,Vh=2;var xa=1,Hh=2,wr=3,Ss=0,Cn=1,ti=2,Js=0,Cr=1,zl=2,kl=3,Gl=4,qo=5;var $s=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Yo=201,Jh=202,$h=203,Vl=204,va=205,Kh=206,Qh=207,jh=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,go=0,_o=1,xo=2,xr=3,vo=4,yo=5,So=6,Mo=7,Hl=0,au=1,ou=2,Ci=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,Jl=6,$l=7;var Kl=300,Ks=301,Rr=302,Zo=303,Jo=304,vr=1e3,Ti=1001,bo=1002,Zt=1003,lu=1004;var ya=1005;var on=1006,$o=1007;var Qi=1008;var Rn=1009,Ql=1010,jl=1011,Ir=1012,Ko=1013,gi=1014,ni=1015,zn=1016,Qo=1017,jo=1018,Qs=1020,ec=35902,tc=35899,nc=1021,ic=1022,kn=1023,Ji=1026,ji=1027,e0=1028,t0=1029,Ms=1030,n0=1031;var i0=1033,Sa=33776,Ma=33777,ba=33778,Ta=33779,s0=35840,r0=35841,a0=35842,o0=35843,l0=36196,c0=37492,h0=37496,u0=37488,f0=37489,Ea=37490,d0=37491,p0=37808,m0=37809,g0=37810,_0=37811,x0=37812,v0=37813,y0=37814,S0=37815,M0=37816,b0=37817,T0=37818,E0=37819,A0=37820,w0=37821,C0=36492,R0=36494,I0=36495,P0=36283,L0=36284,Aa=36285,D0=36286;var na=2300,To=2301,po=2302,Ll=2303,Dl=2400,Nl=2401,Ul=2402;var cu=3200;var sc=0,hu=1,es="",En="srgb",ia="srgb-linear",sa="linear",vt="srgb";var mo=7680;var uu=519,fu=512,du=513,pu=514,rc=515,mu=516,gu=517,ac=518,oc=519,_u=35044,N0=35048;var lc="300 es",jn=2e3,ra=2001;function dd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xu(){let n=aa("canvas");return n.style.display="block",n}var xh={},yr=null;function cc(...n){let e="THREE."+n.shift();yr?yr("log",e,...n):console.log(e,...n)}function vu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=vu(n);let e="THREE."+n.shift();if(yr)yr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=vu(n);let e="THREE."+n.shift();if(yr)yr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ta(...n){let e=n.join(" ");e in xh||(xh[e]=!0,We(...n))}function yu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Su={[go]:go,[xo]:So,[vo]:vo,[xr]:yo,[_o]:_o,[So]:xo,[Mo]:Mo,[yo]:xr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Eo=180/Math.PI;function wa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function md(n,e){return(n%e+e)%e}function fl(n,e,t){return(1-t)*n+t*e}function Mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(n,e){if(e.constructor===Float32Array)return n;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _d(n,e){if(e.constructor===Float32Array)return n;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var mc=class mc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mc.prototype.isVector2=!0;var ut=mc,Ai=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+_*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+_*o;let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-o*d,e[t+2]=l*p+h*d+o*u-c*f,e[t+3]=h*p-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gc=class gc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gc.prototype.isVector3=!0;var X=gc,dl=new X,vh=new Ai,_c=class _c{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],m=s[3],g=s[6],S=s[1],C=s[4],T=s[7],w=s[2],A=s[5],x=s[8];return r[0]=a*_+o*S+c*w,r[3]=a*m+o*C+c*A,r[6]=a*g+o*T+c*x,r[1]=l*_+h*S+f*w,r[4]=l*m+h*C+f*A,r[7]=l*g+h*T+f*x,r[2]=u*_+d*S+p*w,r[5]=u*m+d*C+p*A,r[8]=u*g+d*T+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_c.prototype.isMatrix3=!0;var Je=_c,pl=new Je,yh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:yh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:yh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var ht=xd();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=aa("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vd=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var yd=0,gl=new X,vn=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=on,a=Qi,o=kn,c=Rn,l=n.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=wa(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Kl;vn.DEFAULT_ANISOTROPY=1;var xc=class xc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,T=(d+1)/2,w=(g+1)/2,A=(h+u)/4,x=(f+_)/4,b=(p+m)/4;return C>T&&C>w?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=x/i):T>w?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=A/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-_)/S,this.z=(u-h)/S,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xc.prototype.isVector4=!0;var It=xc,wo=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xo=class Xo{constructor(e,t,i,s,r,a,o,c,l,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,f,u,d,p,_,m)}set(e,t,i,s,r,a,o,c,l,h,f,u,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,_=l*f;t[0]=u+_*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,_=l*f;t[0]=u-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+_,t[1]=c*f,t[5]=_*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*c,d=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,Md)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),cs.crossVectors(i,Fn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),cs.crossVectors(i,Fn)),cs.normalize(),qa.crossVectors(Fn,cs),s[0]=cs.x,s[4]=qa.x,s[8]=Fn.x,s[1]=cs.y,s[5]=qa.y,s[9]=Fn.y,s[2]=cs.z,s[6]=qa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],S=i[3],C=i[7],T=i[11],w=i[15],A=s[0],x=s[4],b=s[8],U=s[12],P=s[1],D=s[5],G=s[9],J=s[13],I=s[2],q=s[6],Q=s[10],H=s[14],ae=s[3],Y=s[7],ne=s[11],re=s[15];return r[0]=a*A+o*P+c*I+l*ae,r[4]=a*x+o*D+c*q+l*Y,r[8]=a*b+o*G+c*Q+l*ne,r[12]=a*U+o*J+c*H+l*re,r[1]=h*A+f*P+u*I+d*ae,r[5]=h*x+f*D+u*q+d*Y,r[9]=h*b+f*G+u*Q+d*ne,r[13]=h*U+f*J+u*H+d*re,r[2]=p*A+_*P+m*I+g*ae,r[6]=p*x+_*D+m*q+g*Y,r[10]=p*b+_*G+m*Q+g*ne,r[14]=p*U+_*J+m*H+g*re,r[3]=S*A+C*P+T*I+w*ae,r[7]=S*x+C*D+T*q+w*Y,r[11]=S*b+C*G+T*Q+w*ne,r[15]=S*U+C*J+T*H+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],S=c*d-l*u,C=o*d-l*f,T=o*u-c*f,w=a*d-l*h,A=a*u-c*h,x=a*f-o*h;return t*(_*S-m*C+g*T)-i*(p*S-m*w+g*A)+s*(p*C-_*w+g*x)-r*(p*T-_*A+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],S=t*o-i*a,C=t*c-s*a,T=t*l-r*a,w=i*c-s*o,A=i*l-r*o,x=s*l-r*c,b=h*_-f*p,U=h*m-u*p,P=h*g-d*p,D=f*m-u*_,G=f*g-d*_,J=u*g-d*m,I=S*J-C*G+T*D+w*P-A*U+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*J-c*G+l*D)*q,e[1]=(s*G-i*J-r*D)*q,e[2]=(_*x-m*A+g*w)*q,e[3]=(u*A-f*x-d*w)*q,e[4]=(c*P-a*J-l*U)*q,e[5]=(t*J-s*P+r*U)*q,e[6]=(m*T-p*x-g*C)*q,e[7]=(h*x-u*T+d*C)*q,e[8]=(a*G-o*P+l*b)*q,e[9]=(i*P-t*G-r*b)*q,e[10]=(p*A-_*T+g*S)*q,e[11]=(f*T-h*A-d*S)*q,e[12]=(o*U-a*D-c*b)*q,e[13]=(t*D-i*U+s*b)*q,e[14]=(_*C-p*w-m*S)*q,e[15]=(h*w-f*C+u*S)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,S=c*l,C=c*h,T=c*f,w=i.x,A=i.y,x=i.z;return s[0]=(1-(_+g))*w,s[1]=(d+T)*w,s[2]=(p-C)*w,s[3]=0,s[4]=(d-T)*A,s[5]=(1-(u+g))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(p+C)*x,s[9]=(m-S)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let l=1/a,h=1/o,f=1/c;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,t.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===jn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ra)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xo.prototype.isMatrix4=!0;var Dt=Xo,sr=new X,ui=new Dt,Sd=new X(0,0,0),Md=new X(1,1,1),cs=new X,qa=new X,Fn=new X,Mh=new Dt,bh=new Ai,ms=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Th=new X,rr=new Ai,Hi=new Dt,Ya=new X,Jr=new X,Td=new X,Ed=new Ai,Eh=new X(1,0,0),Ah=new X(0,1,0),wh=new X(0,0,1),Ch={type:"added"},Ad={type:"removed"},ar={type:"childadded",child:null},_l={type:"childremoved",child:null},Ln=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new ms,i=new Ai,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Je}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ya.copy(e):Ya.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Jr,Ya,this.up):Hi.lookAt(Ya,Jr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Hi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),ar.child=e,this.dispatchEvent(ar),ar.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new X(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hs=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Za={h:0,s:0,l:0};function xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=md(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xl(a,r,e+1/3),this.g=xl(a,r,e),this.b=xl(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let i=bu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return ht.workingToColorSpace(xn.copy(this),e),Math.round(mt(xn.r*255,0,255))*65536+Math.round(mt(xn.g*255,0,255))*256+Math.round(mt(xn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=En){ht.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Za);let i=fl(hs.h,Za.h,t),s=fl(hs.s,Za.s,t),r=fl(hs.l,Za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ft;ft.NAMES=bu;var br=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new X,Wi=new X,vl=new X,Xi=new X,or=new X,lr=new X,Rh=new X,yl=new X,Sl=new X,Ml=new X,bl=new It,Tl=new It,El=new It,ps=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Wi.subVectors(i,t),vl.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Wi),c=fi.dot(vl),l=Wi.dot(Wi),h=Wi.dot(vl),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return bl.setScalar(0),Tl.setScalar(0),El.setScalar(0),bl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,i),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Wi.subVectors(e,t),fi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),fi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),yl.subVectors(e,i);let c=or.dot(yl),l=lr.dot(yl);if(c<=0&&l<=0)return t.copy(i);Sl.subVectors(e,s);let h=or.dot(Sl),f=lr.dot(Sl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(or,a);Ml.subVectors(e,r);let d=or.dot(Ml),p=lr.dot(Ml);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(lr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Rh.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Rh,o);let g=1/(m+_+u);return a=_*g,o=u*g,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),$a.subVectors(this.max,$r),cr.subVectors(e.a,$r),hr.subVectors(e.b,$r),ur.subVectors(e.c,$r),us.subVectors(hr,cr),fs.subVectors(ur,hr),zs.subVectors(cr,ur);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-zs.z,zs.y,us.z,0,-us.x,fs.z,0,-fs.x,zs.z,0,-zs.x,-us.y,us.x,0,-fs.y,fs.x,0,-zs.y,zs.x,0];return!Al(t,cr,hr,ur,$a)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,cr,hr,ur,$a))?!1:(Ka.crossVectors(us,fs),t=[Ka.x,Ka.y,Ka.z],Al(t,cr,hr,ur,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new X,new X,new X,new X,new X,new X,new X,new X],di=new X,Ja=new wi,cr=new X,hr=new X,ur=new X,us=new X,fs=new X,zs=new X,$r=new X,$a=new X,Ka=new X,ks=new X;function Al(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=e.dot(ks),l=t.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Yt=new X,Qa=new ut,Cd=0,mi=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.array)}};var ca=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ei=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rd=new wi,Kr=new X,wl=new X,gs=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(wl)),this.expandByPoint(Kr.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Id=0,Qn=new Dt,Cl=new Ln,fr=new X,On=new wi,Qr=new wi,an=new X,$i=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?ha:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ei(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(On.min,Qr.min),On.expandByPoint(an),an.addVectors(On.max,Qr.max),On.expandByPoint(an)):(On.expandByPoint(Qr.min),On.expandByPoint(Qr.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),an.add(fr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new X,c[U]=new X;let h=new X,f=new X,u=new X,d=new ut,p=new ut,_=new ut,m=new X,g=new X;function S(U,P,D){l[U]=l[P]=l[D]=1,h.fromBufferAttribute(i,U),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(G),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(G),o[U].add(m),o[P].add(m),o[D].add(m),c[U].add(g),c[P].add(g),c[D].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,P=C.length;U<P;++U){let D=C[U],G=D.start,J=D.count;for(let I=G,q=G+J;I<q;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let T=new X,w=new X,A=new X,x=new X;function b(U){A.fromBufferAttribute(s,U),x.copy(A);let P=o[U];T.copy(P),T.sub(A.multiplyScalar(A.dot(P))).normalize(),w.crossVectors(x,P);let G=w.dot(c[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,G)}for(let U=0,P=i.count;U<P;++U)l[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,h=new X,f=new X;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new mi(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new X,Pd=new X,Ld=new Je,pi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rl.subVectors(i,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ld.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dd=0,Ws=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=Cr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=va,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new X,Il=new X,ja=new X,eo=new X,Ro=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Il.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(Il);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=eo.dot(this.direction),c=-eo.dot(ja),l=eo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Il).addScaledVector(ja,u),d}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,C=i.z-a.z,T=Math.abs(c),w=Math.abs(l),A=Math.abs(h),x,b,U,P,D,G,J,I,q,Q,H,ae;if(T>=w&&T>=A?(U=c,G=f,q=p,ae=g,c>=0?(x=l,b=h,P=u,D=d,J=_,I=m,Q=S,H=C):(x=h,b=l,P=d,D=u,J=m,I=_,Q=C,H=S)):w>=A?(U=l,G=u,q=_,ae=S,l>=0?(x=h,b=c,P=d,D=f,J=m,I=p,Q=C,H=g):(x=c,b=h,P=f,D=d,J=p,I=m,Q=g,H=C)):(U=h,G=d,q=m,ae=C,h>=0?(x=c,b=l,P=f,D=u,J=p,I=_,Q=g,H=S):(x=l,b=c,P=u,D=f,J=_,I=p,Q=S,H=g)),U===0)return null;let Y=x/U,ne=b/U,re=1/U,Ce=P-Y*G,Ye=D-ne*G,$=J-Y*q,ye=I-ne*q,Ie=Q-Y*ae,ze=H-ne*ae,Se=Ie*ye-ze*$,Fe=Ce*ze-Ye*Ie,Mt=$*Ye-ye*Ce;if(s){if(Se<0||Fe<0||Mt<0)return null}else if((Se<0||Fe<0||Mt<0)&&(Se>0||Fe>0||Mt>0))return null;let Be=Se+Fe+Mt;if(Be===0)return null;let gt=re*(Se*G+Fe*q+Mt*ae);return(Be>0?gt<0:gt>0)?null:this.at(gt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xs=class extends Ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ih=new Dt,Gs=new Ro,to=new gs,Ph=new X,no=new X,io=new X,so=new X,Pl=new X,ro=new X,Lh=new X,ao=new X,fn=class extends Ln{constructor(e=new $i,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Pl.fromBufferAttribute(f,e),a?ro.addScaledVector(Pl,h):ro.addScaledVector(Pl.sub(t),h))}t.add(ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(to.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(to,Ph)===null||Gs.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=S,w=C;T<w;T+=3){let A=o.getX(T),x=o.getX(T+1),b=o.getX(T+2);s=oo(this,g,e,i,l,h,f,A,x,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let S=o.getX(m),C=o.getX(m+1),T=o.getX(m+2);s=oo(this,a,e,i,l,h,f,S,C,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let T=S,w=C;T<w;T+=3){let A=T,x=T+1,b=T+2;s=oo(this,g,e,i,l,h,f,A,x,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let S=m,C=m+1,T=m+2;s=oo(this,a,e,i,l,h,f,S,C,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nd(n,e,t,i,s,r,a,o){let c;if(e.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ss,o),c===null)return null;ao.copy(o),ao.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ao);return l<t.near||l>t.far?null:{distance:l,point:ao.clone(),object:n}}function oo(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,no),n.getVertexPosition(c,io),n.getVertexPosition(l,so);let h=Nd(n,e,t,i,no,io,so,Lh);if(h){let f=new X;ps.getBarycoord(Lh,no,io,so,f),s&&(h.uv=ps.getInterpolatedAttribute(s,o,c,l,f,new ut)),r&&(h.uv1=ps.getInterpolatedAttribute(r,o,c,l,f,new ut)),a&&(h.normal=ps.getInterpolatedAttribute(a,o,c,l,f,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new X,materialIndex:0};ps.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=f}return h}var qs=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Zt,h=Zt,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Dt,Dh=new Dt,lo=[],Nh=new wi,Ud=new Dt,jr=new fn,ea=new gs,ua=class extends fn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ud)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),Nh.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),ea.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Dh.multiplyMatrices(i,dr),jr.matrixWorld=Dh,jr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let c=lo[a];c.instanceId=r,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,e0,ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new gs,Fd=new ut(.5,.5),co=new X,Zs=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],S=r[12],C=r[13],T=r[14],w=r[15];if(s[0].setComponents(l-a,d-h,g-p,w-S).normalize(),s[1].setComponents(l+a,d+h,g+p,w+S).normalize(),s[2].setComponents(l+o,d+f,g+_,w+C).normalize(),s[3].setComponents(l-o,d-f,g-_,w-C).normalize(),i)s[4].setComponents(c,u,m,T).normalize(),s[5].setComponents(l-c,d-u,g-m,w-T).normalize();else if(s[4].setComponents(l-c,d-u,g-m,w-T).normalize(),t===jn)s[5].setComponents(l+c,d+u,g+m,w+T).normalize();else if(t===ra)s[5].setComponents(c,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Fd.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new Dt,Io=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Uh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var fa=class extends vn{constructor(e=[],t=Ks,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ki=class extends vn{constructor(e,t,i=gi,s,r,a,o=Zt,c=Zt,l,h=Ji,f=1){if(h!==Ji&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Ki{constructor(e,t=gi,i=Ks,s,r,a=Zt,o=Zt,c,l=Ji){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tr=class n extends $i{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ei(l,3)),this.setAttribute("normal",new ei(h,3)),this.setAttribute("uv",new ei(f,2));function p(_,m,g,S,C,T,w,A,x,b,U){let P=T/x,D=w/b,G=T/2,J=w/2,I=A/2,q=x+1,Q=b+1,H=0,ae=0,Y=new X;for(let ne=0;ne<Q;ne++){let re=ne*D-J;for(let Ce=0;Ce<q;Ce++){let Ye=Ce*P-G;Y[_]=Ye*S,Y[m]=re*C,Y[g]=I,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(Ce/x),f.push(1-ne/b),H+=1}}for(let ne=0;ne<b;ne++)for(let re=0;re<x;re++){let Ce=u+re+q*ne,Ye=u+re+q*(ne+1),$=u+(re+1)+q*(ne+1),ye=u+(re+1)+q*ne;c.push(Ce,Ye,ye),c.push(Ye,$,ye),ae+=6}o.addGroup(d,ae,U),d+=ae,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _s=class n extends $i{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let S=g*u-a;for(let C=0;C<l;C++){let T=C*f-r;p.push(T,-S,0),_.push(0,0,1),m.push(C/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<o;S++){let C=S+l*g,T=S+l*(g+1),w=S+1+l*(g+1),A=S+1+l*g;d.push(C,T,A),d.push(T,w,A)}this.setIndex(d),this.setAttribute("position",new ei(p,3)),this.setAttribute("normal",new ei(_,3)),this.setAttribute("uv",new ei(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Fh(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function yn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function Fh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Od(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Tu={clone:js,merge:yn},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new It().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Po=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lo=class extends Ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends Ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,o=2*t-i;break;case Ul:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:a=e,c=2*i-t;break;case Ul:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,S=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,C=(-1-d)*m+(1.5+d)*_+.5*p,T=d*m-d*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+S*a[l+w]+C*a[c+w]+T*a[f+w];return r}},Uo=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Fo=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends xs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=d*u+p*2,S=f[g],C=f[g+1],T=e*u+p*2,w=h[T],A=h[T+1],x=Gd(i,t,S,w,s);r[p]=Eu(x,_,C,A,m)}return r}};function Eu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function kd(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Gd(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Eu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=kd(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ho(e.settings)&&(i.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Ll:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ho(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ho(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&pd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=To;var vs=class extends Bn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=na;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};zo.prototype.ValueTypeName="number";var ko=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ai.slerpFlat(r,0,a,l-o,a,l,c);return r}},ma=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Bn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=na;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Au=new Vo,Ho=class{constructor(e){this.manager=e!==void 0?e:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=new X,fo=new Ai,bi=new X,ga=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uo,fo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new X,zh=new ut,kh=new ut,An=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ul*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Er=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _a=class extends $i{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mr=-90,gr=1,Ar=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new An(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new An(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new An(mr,gr,e,t);o.layers=this.layers,this.add(o);let c=new An(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new An(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wo=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Vd=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Hd="[^"+fc.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Xd=/(WCOD+)?/.source.replace("WCOD",Hd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Jd=["material","materials","bones","map"],Fl=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Fl;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var vc=class vc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};vc.prototype.isMatrix2=!0;var Ol=vc;function pc(n,e,t,i){let s=$d(i);switch(t){case nc:return n*e;case e0:return n*e/s.components*s.byteLength;case t0:return n*e/s.components*s.byteLength;case Ms:return n*e*2/s.components*s.byteLength;case n0:return n*e*2/s.components*s.byteLength;case ic:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case i0:return n*e*4/s.components*s.byteLength;case Sa:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case r0:case o0:return Math.max(n,16)*Math.max(e,8)/4;case s0:case a0:return Math.max(n,8)*Math.max(e,8)/2;case l0:case c0:case u0:case f0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case h0:case Ea:case d0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case p0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case m0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case g0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case x0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case v0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case y0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case S0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case M0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case b0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case T0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case E0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case A0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case w0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case C0:case R0:case I0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case P0:case L0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Aa:case D0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $d(n){switch(n){case Rn:case Ql:return{byteLength:1,components:1};case Ir:case jl:case zn:return{byteLength:2,components:1};case Qo:case jo:return{byteLength:2,components:4};case gi:case Ko:case ni:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qd(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let _=f[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,$p=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,E1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:jd,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:fp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:_p,color_fragment:xp,color_pars_fragment:vp,color_pars_vertex:yp,color_vertex:Sp,common:Mp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:Ap,emissivemap_pars_fragment:wp,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Ip,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Hp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:$p,lights_fragment_begin:Kp,lights_fragment_maps:Qp,lights_fragment_end:jp,lightprobes_pars_fragment:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:am,map_particle_fragment:om,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:dm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:_m,normal_pars_fragment:xm,normal_pars_vertex:vm,normal_vertex:ym,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Em,opaque_fragment:Am,packing:wm,premultiplied_alpha_fragment:Cm,project_vertex:Rm,dithering_fragment:Im,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Um,shadowmap_vertex:Fm,shadowmask_pars_fragment:Om,skinbase_vertex:Bm,skinning_pars_vertex:zm,skinning_vertex:km,skinnormal_vertex:Gm,specularmap_fragment:Vm,specularmap_pars_fragment:Hm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:Jm,uv_vertex:$m,worldpos_vertex:Km,background_vert:Qm,background_frag:jm,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:a1,distance_frag:o1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:_1,meshnormal_vert:x1,meshnormal_frag:v1,meshphong_vert:y1,meshphong_frag:S1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:T1,meshtoon_frag:E1,points_vert:A1,points_frag:w1,shadow_vert:C1,shadow_frag:R1,sprite_vert:I1,sprite_frag:P1},be={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ii={basic:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:yn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:yn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ft(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:yn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:yn([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:yn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:yn([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:yn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:yn([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:yn([be.common,be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:yn([be.lights,be.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ii.physical={uniforms:yn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var U0={r:0,b:0,g:0},L1=new Dt,Ju=new Je;Ju.set(-1,0,0,0,1,0,0,0,1);function D1(n,e,t,i,s,r){let a=new ft(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let T=S.backgroundBlurriness>0;C=e.get(C,T)}return C}function p(S){let C=!1,T=d(S);T===null?m(a,o):T&&T.isColor&&(m(T,1),C=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,C){let T=d(C);T&&T.isCubeTexture?(l===void 0&&(l=new fn(new Tr(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:js(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(C.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ju),l.material.toneMapped=ht.getTransfer(T.colorSpace)!==vt,(h!==T||f!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new fn(new _s(2,2),new Dn({name:"BackgroundMaterial",uniforms:js(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ht.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,C){S.getRGB(U0,uc(n)),t.buffers.color.setClear(U0.r,U0.g,U0.b,C,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:p,addToRenderList:_,dispose:g}}function N1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,G,J,I,q){let Q=!1,H=f(D,I,J,G);r!==H&&(r=H,l(r.object)),Q=d(D,I,J,q),Q&&p(D,I,J,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,T(D,G,J,I),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,G,J,I){let q=I.wireframe===!0,Q=i[G.id];Q===void 0&&(Q={},i[G.id]=Q);let H=D.isInstancedMesh===!0?D.id:0,ae=Q[H];ae===void 0&&(ae={},Q[H]=ae);let Y=ae[J.id];Y===void 0&&(Y={},ae[J.id]=Y);let ne=Y[q];return ne===void 0&&(ne=u(c()),Y[q]=ne),ne}function u(D){let G=[],J=[],I=[];for(let q=0;q<t;q++)G[q]=0,J[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,G,J,I){let q=r.attributes,Q=G.attributes,H=0,ae=J.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let re=q[Y],Ce=Q[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),re===void 0||re.attribute!==Ce||Ce&&re.data!==Ce.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(D,G,J,I){let q={},Q=G.attributes,H=0,ae=J.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let re=Q[Y];re===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let Ce={};Ce.attribute=re,re&&re.data&&(Ce.data=re.data),q[Y]=Ce,H++}r.attributes=q,r.attributesNum=H,r.index=I}function _(){let D=r.newAttributes;for(let G=0,J=D.length;G<J;G++)D[G]=0}function m(D){g(D,0)}function g(D,G){let J=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;J[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),q[D]!==G&&(n.vertexAttribDivisor(D,G),q[D]=G)}function S(){let D=r.newAttributes,G=r.enabledAttributes;for(let J=0,I=G.length;J<I;J++)G[J]!==D[J]&&(n.disableVertexAttribArray(J),G[J]=0)}function C(D,G,J,I,q,Q,H){H===!0?n.vertexAttribIPointer(D,G,J,q,Q):n.vertexAttribPointer(D,G,J,I,q,Q)}function T(D,G,J,I){_();let q=I.attributes,Q=J.getAttributes(),H=G.defaultAttributeValues;for(let ae in Q){let Y=Q[ae];if(Y.location>=0){let ne=q[ae];if(ne===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let re=ne.normalized,Ce=ne.itemSize,Ye=e.get(ne);if(Ye===void 0)continue;let $=Ye.buffer,ye=Ye.type,Ie=Ye.bytesPerElement,ze=ye===n.INT||ye===n.UNSIGNED_INT||ne.gpuType===Ko;if(ne.isInterleavedBufferAttribute){let Se=ne.data,Fe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Mt=ne.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<Y.locationSize;Be++)g(Y.location+Be,Se.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<Y.locationSize;Be++)m(Y.location+Be);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Be=0;Be<Y.locationSize;Be++)C(Y.location+Be,Ce/Y.locationSize,ye,re,Fe*Ie,(Mt+Ce/Y.locationSize*Be)*Ie,ze)}else{if(ne.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)g(Y.location+Se,ne.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<Y.locationSize;Se++)m(Y.location+Se);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Se=0;Se<Y.locationSize;Se++)C(Y.location+Se,Ce/Y.locationSize,ye,re,Ce*Ie,Ce/Y.locationSize*Se*Ie,ze)}}else if(H!==void 0){let re=H[ae];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(Y.location,re);break;case 3:n.vertexAttrib3fv(Y.location,re);break;case 4:n.vertexAttrib4fv(Y.location,re);break;default:n.vertexAttrib1fv(Y.location,re)}}}}S()}function w(){U();for(let D in i){let G=i[D];for(let J in G){let I=G[J];for(let q in I){let Q=I[q];for(let H in Q)h(Q[H].object),delete Q[H];delete I[q]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let G=i[D.id];for(let J in G){let I=G[J];for(let q in I){let Q=I[q];for(let H in Q)h(Q[H].object),delete Q[H];delete I[q]}}delete i[D.id]}function x(D){for(let G in i){let J=i[G];for(let I in J){let q=J[I];if(q[D.id]===void 0)continue;let Q=q[D.id];for(let H in Q)h(Q[H].object),delete Q[H];delete q[D.id]}}}function b(D){for(let G in i){let J=i[G],I=D.isInstancedMesh===!0?D.id:0,q=J[I];if(q!==void 0){for(let Q in q){let H=q[Q];for(let ae in H)h(H[ae].object),delete H[ae];delete q[Q]}delete J[I],Object.keys(J).length===0&&delete i[G]}}}function U(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function U1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==ni&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:T,maxSamples:w,samples:A}}function O1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new pi,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let S=r?0:i,C=S*4,T=g.clippingState||null;c.value=T,T=h(p,u,C,d);for(let w=0;w!==C;++w)T[w]=t[w];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,T=d;C!==_;++C,T+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ia=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Js});r.uniforms.tEquirect.value=t;let a=new fn(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=on),new Ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wu=256,B1=3,z1=20,$u=256,Ku=16,k1=3,G1=new X,V1=new ft,O0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new fn(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=G1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(V1));let m=new Ar(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wu,Mu(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Rr?this._setSize(e.image.length===0?wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Cu(e,!1,!1),i=Math.log2(e)-B1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=W1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ku);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-k1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Cu(n,e,t){return new Ia(n,{minFilter:Qi,generateMipmaps:e,type:zn,colorSpace:ia,depthBuffer:t})}function Pa(n,e,t){return new Dn({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Cn,blending:Js,depthTest:!1,depthWrite:!1})}function H1(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function W1(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function X1(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function Ru(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Zo||d===Jo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ia(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Zo||d===Jo,_=d===Ks||d===Rr;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new O0(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return p&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new O0(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Zo?u.mapping=Ks:d===Jo&&(u.mapping=Rr),u}function c(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Y1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ta("WebGLRenderer: "+i+" extension not supported."),s}}}function Z1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.array.length:m.array.length/3-1,C=m.count>=65535?ha:ca,T=new C(Math.ceil(S/3)*6,1),w=T.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,U=0;b<S;b+=3){let P=x[b+0],D=x[b+1],G=x[b+2];w[U++]=P,w[U++]=D,w[U++]=D,w[U++]=G,w[U++]=G,w[U++]=P}}else{g=m.version;for(let x=0,b=0;x<S;x+=3){let U=x+0,P=x+1,D=x+2;w[b++]=U,w[b++]=P,w[b++]=P,w[b++]=D,w[b++]=D,w[b++]=U}}T.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,T)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function J1(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function $1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function K1(n,e,t){let i=new WeakMap,s=new It;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let U=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),_===!0&&(C=3);let T=o.attributes.position.count*C,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*w*4*f),x=new oa(A,T,w,f);x.type=ni,x.needsUpdate=!0;let b=C*4;for(let P=0;P<f;P++){let D=m[P],G=g[P],J=S[P],I=T*w*4*P;for(let q=0;q<D.count;q++){let Q=q*b;d===!0&&(s.fromBufferAttribute(D,q),A[I+Q+0]=s.x,A[I+Q+1]=s.y,A[I+Q+2]=s.z,A[I+Q+3]=0),p===!0&&(s.fromBufferAttribute(G,q),A[I+Q+4]=s.x,A[I+Q+5]=s.y,A[I+Q+6]=s.z,A[I+Q+7]=0),_===!0&&(s.fromBufferAttribute(J,q),A[I+Q+8]=s.x,A[I+Q+9]=s.y,A[I+Q+10]=s.z,A[I+Q+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ut(T,w)},i.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q1(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var j1={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function eg(n,e,t,i,s,r){let a=new wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new $i;h.setAttribute("position",new ei([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ei([0,2,0,0,2,0],2));let f=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fn(h,f),d=new Er(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,S=null,C=[],T=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),c!==null&&c.setSize(w,A);for(let x=0;x<C.length;x++){let b=C[x];b.setSize&&b.setSize(w,A)}},this.setEffects=function(w){C=w,T=C.length>0&&C[0].isRenderPass===!0;let A=a.width,x=a.height;C.length>0&&o===null&&(o=new wn(A,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(A,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&C.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ki(A,x),r===!0&&(l.format=ji,l.type=Qs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<C.length;U++){let P=C[U];P.setSize&&P.setSize(A,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,A){if(m||w.toneMapping===Ci&&C.length===0)return!1;if(S=A,A!==null){let x=A.width,b=A.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return T===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ci,!0},this.hasRenderPass=function(){return T},this.end=function(w,A){w.toneMapping=g,m=!0;let x=a,b=o;for(let U=0;U<C.length;U++){let P=C[U];P.enabled!==!1&&(P.render(w,b,x,A),P.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},ht.getTransfer(p)===vt&&(f.defines.SRGB_TRANSFER="");let U=j1[_];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(S),w.render(u,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Qu=new vn,ju=new Ki(1,1),ef=new da(1),tf=new oa,nf=new Co,sf=new fa,Pu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function z0(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),en(t,i)}}function ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),en(t,i)}}function og(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),en(t,i)}}function lg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function k0(n){return n.version===0&&(n.compareFunction=oc,n.needsUpdate=!0),n}function gg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=k0(ju):r=Qu,t.setTexture2D(e||r,s)}function _g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nf,s)}function xg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=k0(ef):r=sf,t.setTextureCube(e||r,s)}function vg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tf,s)}function yg(n){switch(n){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}function Sg(n,e){n.uniform1fv(this.addr,e)}function Mg(n,e){let t=Lr(e,this.size,2);n.uniform2fv(this.addr,t)}function bg(n,e){let t=Lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Tg(n,e){let t=Lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Eg(n,e){let t=Lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ag(n,e){let t=Lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wg(n,e){let t=Lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cg(n,e){n.uniform1iv(this.addr,e)}function Rg(n,e){n.uniform2iv(this.addr,e)}function Ig(n,e){n.uniform3iv(this.addr,e)}function Pg(n,e){n.uniform4iv(this.addr,e)}function Lg(n,e){n.uniform1uiv(this.addr,e)}function Dg(n,e){n.uniform2uiv(this.addr,e)}function Ng(n,e){n.uniform3uiv(this.addr,e)}function Ug(n,e){n.uniform4uiv(this.addr,e)}function Fg(n,e,t){let i=this.cache,s=e.length,r=z0(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=k0(ju):a=Qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Og(n,e,t){let i=this.cache,s=e.length,r=z0(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nf,r[a])}function Bg(n,e,t){let i=this.cache,s=e.length,r=z0(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=k0(ef):a=sf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zg(n,e,t){let i=this.cache,s=e.length,r=z0(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tf,r[a])}function kg(n){switch(n){case 5126:return Sg;case 35664:return Mg;case 35665:return bg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return wg;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}var Mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},bc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function Gg(n,e,t){let i=n.name,s=i.length;for(yc.lastIndex=0;;){let r=yc.exec(i),a=yc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Fu(t,l===void 0?new Mc(o,n,e):new bc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Tc(o),Fu(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Gg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ou(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vg=37297,Hg=0;function Wg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Bu=new Je;function Xg(n){ht._getMatrix(Bu,ht.workingColorSpace,n);let e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wg(n.getShaderSource(e),o)}else return r}function qg(n,e){let t=Xg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yg={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[Jl]:"AgX",[$l]:"Neutral",[Zl]:"Custom"};function Zg(n,e){let t=Yg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var F0=new X;function Jg(){ht.getLuminanceCoefficients(F0);let n=F0.x.toFixed(4),e=F0.y.toFixed(4),t=F0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Kg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ra(n){return n!==""}function ku(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(jg,e3)}function e3(n,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ec(t)}var t3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(t3,n3)}function n3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var i3={[xa]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function s3(n){return i3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r3={[Rr]:"ENVMAP_MODE_REFRACTION"};function a3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o3={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function l3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":o3[n.combine]||"ENVMAP_BLENDING_NONE"}function c3(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=s3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a3(t),f=l3(t),u=$g(t),d=Kg(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(_=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Ec(a),a=ku(a,t),a=Gu(a,t),o=Ec(o),o=ku(o,t),o=Gu(o,t),a=Vu(a),o=Vu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,C=g+m+o,T=Ou(s,s.VERTEX_SHADER,S),w=Ou(s,s.FRAGMENT_SHADER,C);s.attachShader(p,T),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(T)||"",J=s.getShaderInfoLog(w)||"",I=D.trim(),q=G.trim(),Q=J.trim(),H=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,w);else{let Y=zu(s,T,"vertex"),ne=zu(s,w,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Y+`
`+ne)}else I!==""?We("WebGLProgram: Program Info Log:",I):(q===""||Q==="")&&(ae=!1);ae&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(T),s.deleteShader(w),x=new Pr(s,p),b=Qg(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Vg)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var h3=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wc(e),t.set(e,i)),i}},wc=class{constructor(e){this.id=h3++,this.code=e,this.usedTimes=0}};function u3(n){return n===Ms||n===Ea||n===Aa}function f3(n,e,t,i,s,r){let a=new la,o=new Ac,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,U,P,D,G){let J=P.fog,I=D.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||q,Q),ae=u[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,re=ne!==void 0?ne.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let Ye,$,ye,Ie;if(ae){let Me=Ii[ae];Ye=Me.vertexShader,$=Me.fragmentShader}else{Ye=x.vertexShader,$=x.fragmentShader;let Me=o.getVertexShaderStage(x),St=o.getFragmentShaderStage(x);o.update(x,Me,St),ye=Me.id,Ie=St.id}let ze=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Be=!!x.map,gt=!!x.matcap,Tt=!!H,ot=Tt&&H.isPMREMTexture===!0,hn=!!x.aoMap,Kt=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,Bt=!!x.normalMap,Mi=!!x.displacementMap,nn=!!x.emissiveMap,Zn=!!x.metalnessMap,Jn=!!x.roughnessMap,$n=x.anisotropy>0,N=x.clearcoat>0,Kn=x.diffuseRoughness>0,Ft=x.dispersion>0,Ot=x.retroreflectivity>0,ve=x.iridescence>0,Qt=x.sheen>0,He=x.transmission>0,Ke=$n&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,le=Kn&&!!x.diffuseRoughnessMap,te=ve&&!!x.iridescenceMap,fe=ve&&!!x.iridescenceThicknessMap,_e=Qt&&!!x.sheenColorMap,K=Qt&&!!x.sheenRoughnessMap,j=!!x.specularMap,pe=!!x.specularColorMap,R=!!x.specularIntensityMap,ee=He&&!!x.transmissionMap,Z=He&&!!x.thicknessMap,me=!!x.gradientMap,ue=!!x.alphaMap,de=x.alphaTest>0,Oe=!!x.alphaHash,tt=!!x.extensions,ce=Ci;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ke=ot?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,et={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:$,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:gt,envMap:Tt,envMapMode:Tt&&H.mapping,envMapPMREM:ot,envMapMaxLod:ot?ke.length-1:null,envMapSize:ot?ke[0].width:null,aoMap:hn,lightMap:Kt,bumpMap:Pn,normalMap:Bt,displacementMap:Mi,emissiveMap:nn,normalMapObjectSpace:Bt&&x.normalMapType===hu,normalMapTangentSpace:Bt&&x.normalMapType===sc,packedNormalMap:Bt&&x.normalMapType===sc&&u3(x.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:$n,anisotropyMap:Ke,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Kn,diffuseRoughnessMap:le,dispersion:Ft,retroreflection:Ot,iridescence:ve,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:Qt,sheenColorMap:_e,sheenRoughnessMap:K,specularMap:j,specularColorMap:pe,specularIntensityMap:R,transmission:He,transmissionMap:ee,thicknessMap:Z,gradientMap:me,opaque:x.transparent===!1&&x.blending===Cr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:de,alphaHash:Oe,combine:x.combine,mapUv:Be&&d(x.map.channel),aoMapUv:hn&&d(x.aoMap.channel),lightMapUv:Kt&&d(x.lightMap.channel),bumpMapUv:Pn&&d(x.bumpMap.channel),normalMapUv:Bt&&d(x.normalMap.channel),displacementMapUv:Mi&&d(x.displacementMap.channel),emissiveMapUv:nn&&d(x.emissiveMap.channel),metalnessMapUv:Zn&&d(x.metalnessMap.channel),roughnessMapUv:Jn&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:pe&&d(x.specularColorMap.channel),specularIntensityMapUv:R&&d(x.specularIntensityMap.channel),transmissionMapUv:ee&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Bt||$n),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Be||ue),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:nn&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)b.push(U),b.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let b=u[x.type],U;if(b){let P=Ii[b];U=Tu.clone(P.uniforms)}else U=x.uniforms;return U}function C(x,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new c3(n,b,x,s),l.push(U),h.set(b,U)),U}function T(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:A}}function d3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=p,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=m,S.group=g),e++,S}function c(u,d,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let C=o(u,d,p,_,m,g);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):t.push(C)}function l(u,d,p,_,m,g){let S=o(u,d,p,_,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||p3),i.length>1&&i.sort(d||Wu),s.length>1&&s.sort(d||Wu)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function m3(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xu,n.set(i,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function g3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ft};break;case"SpotLight":t={position:new X,direction:new X,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function _3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var x3=0;function v3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y3(n){let e=new g3,t=_3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new Dt,a=new Dt;function o(l){let h=0,f=0,u=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,S=0,C=0,T=0,w=0,A=0,x=0,b=0,U=0,P=0;l.sort(v3);for(let G=0,J=l.length;G<J;G++){let I=l[G],q=I.color,Q=I.intensity,H=I.distance,ae=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?ae=I.shadow.map.texture:ae=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*Q,f+=q.g*Q,u+=q.b*Q;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(I.sh.coefficients[Y],Q);P++}else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=ae;let Ce=ne.getViewportCount();for(let Ye=0;Ye<Ce;Ye++)i.sunShadowMatrix[_+Ye]=ne.getMatrix(Ye),i.sunShadowCascade[_+Ye]=ne._cascadeData[Ye];_+=Ce,p++}i.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=Y,m++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(q).multiplyScalar(Q),Y.distance=H,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[S]=Y;let ne=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,ne.updateMatrices(I),I.castShadow&&U++),i.spotLightMatrix[S]=ne.matrix,I.castShadow){let re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.spotShadow[S]=re,i.spotShadowMap[S]=ae,x++}S++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(q).multiplyScalar(Q),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=Y,C++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let ne=I.shadow,re=t.get(I);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,re.shadowCameraNear=ne.camera.near,re.shadowCameraFar=ne.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=I.shadow.matrix,A++}i.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(Q),Y.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[T]=Y,T++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==T||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=C,i.point.length=g,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=P,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=T,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=P,i.version=x3++)}function c(l,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let S=0,C=l.length;S<C;S++){let T=l[S];if(T.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(T.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function qu(n){let e=new y3(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function S3(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qu(n),e.set(s,[o])):r>=a.length?(o=new qu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var M3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T3=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],E3=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yu=new Dt,Ca=new X,Sc=new X;function A3(n,e,t){let i=new Zs,s=new ut,r=new ut,a=new It,o=new Lo,c=new Do,l={},h=t.maxTextureSize,f={[Ss]:Cn,[Cn]:Ss,[ti]:ti},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:M3,fragmentShader:b3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new $i;p.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let g=this.type;this.render=function(A,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Hh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let U=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Js),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let J=g!==this.type;J&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=A.length;I<q;I++){let Q=A[I],H=Q.shadow;if(H===void 0){We("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ae=H.getFrameExtents();s.multiply(ae),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||J===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===wr){if(Q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new wn(s.x,s.y,{format:Ms,type:zn,minFilter:on,magFilter:on,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new Ki(s.x,s.y,ni),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Ji,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt}else Q.isPointLight?(H.map=new Ia(s.x),H.map.depthTexture=new da(s.x,gi)):(H.map=new wn(s.x,s.y),H.map.depthTexture=new Ki(s.x,s.y,gi)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Ji,this.type===xa?(H.map.depthTexture.compareFunction=Y?ac:rc,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,b);let re=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ce=0;Ce<ne;Ce++){let Ye=H.getCamera(Ce);if(Q.isPointLight){let $=H.camera,ye=H.matrix,Ie=Q.distance||$.far;Ie!==$.far&&($.far=Ie,$.updateProjectionMatrix()),Ca.setFromMatrixPosition(Q.matrixWorld),$.position.copy(Ca),Sc.copy($.position),Sc.add(T3[Ce]),$.up.copy(E3[Ce]),$.lookAt(Sc),$.updateMatrixWorld(),ye.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Yu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yu,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(H.map),n.clear());let $=H.getViewport(Ce);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),G.viewport(a)}i=H.getFrustum(Ce),T(x,b,Ye,Q,re,this.type)}H.isPointLightShadow!==!0&&this.type===wr&&S(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,P,D)};function S(A,x){let b=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new wn(s.x,s.y,{format:Ms,type:zn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,b,d,_,null)}function C(A,x,b,U){let P=null,D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)P=D;else if(P=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=P.uuid,J=x.uuid,I=l[G];I===void 0&&(I={},l[G]=I);let q=I[J];q===void 0&&(q=P.clone(),I[J]=q,x.addEventListener("dispose",w)),P=q}if(P.visible=x.visible,P.wireframe=x.wireframe,U===wr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=n.properties.get(P);G.light=b}return P}function T(A,x,b,U,P,D){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===wr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=e.update(A),q=A.material;if(Array.isArray(q)){let Q=I.groups;for(let H=0,ae=Q.length;H<ae;H++){let Y=Q[H],ne=q[Y.materialIndex];if(ne&&ne.visible){let re=C(A,ne,U,D);A.onBeforeShadow(n,A,x,b,I,re,Y),n.renderBufferDirect(b,null,I,re,A,Y),A.onAfterShadow(n,A,x,b,I,re,Y)}}}else if(q.visible){let Q=C(A,q,U,D);A.onBeforeShadow(n,A,x,b,I,Q,null),n.renderBufferDirect(b,null,I,Q,A,null),A.onAfterShadow(n,A,x,b,I,Q,null)}}let J=A.children;for(let I=0,q=J.length;I<q;I++)T(J[I],x,b,U,P,D)}function w(A){A.target.removeEventListener("dispose",w);for(let b in l){let U=l[b],P=A.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function w3(n,e){function t(){let R=!1,ee=new It,Z=null,me=new It(0,0,0,0);return{setMask:function(ue){Z!==ue&&!R&&(n.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){R=ue},setClear:function(ue,de,Oe,tt,ce){ce===!0&&(ue*=tt,de*=tt,Oe*=tt),ee.set(ue,de,Oe,tt),me.equals(ee)===!1&&(n.clearColor(ue,de,Oe,tt),me.copy(ee))},reset:function(){R=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let R=!1,ee=!1,Z=null,me=null,ue=null;return{setReversed:function(de){if(ee!==de){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=de;let tt=ue;ue=null,this.setClear(tt)}},getReversed:function(){return ee},setTest:function(de){de?Se(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(de){Z!==de&&!R&&(n.depthMask(de),Z=de)},setFunc:function(de){if(ee&&(de=Su[de]),me!==de){switch(de){case go:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case xo:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case vo:n.depthFunc(n.EQUAL);break;case yo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case Mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=de}},setLocked:function(de){R=de},setClear:function(de){ue!==de&&(ue=de,ee&&(de=1-de),n.clearDepth(de))},reset:function(){R=!1,Z=null,me=null,ue=null,ee=!1}}}function s(){let R=!1,ee=null,Z=null,me=null,ue=null,de=null,Oe=null,tt=null,ce=null;return{setTest:function(ke){R||(ke?Se(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!R&&(n.stencilMask(ke),ee=ke)},setFunc:function(ke,et,Me){(Z!==ke||me!==et||ue!==Me)&&(n.stencilFunc(ke,et,Me),Z=ke,me=et,ue=Me)},setOp:function(ke,et,Me){(de!==ke||Oe!==et||tt!==Me)&&(n.stencilOp(ke,et,Me),de=ke,Oe=et,tt=Me)},setLocked:function(ke){R=ke},setClear:function(ke){ce!==ke&&(n.clearStencil(ke),ce=ke)},reset:function(){R=!1,ee=null,Z=null,me=null,ue=null,de=null,Oe=null,tt=null,ce=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,S=null,C=null,T=null,w=null,A=null,x=null,b=new ft(0,0,0),U=0,P=!1,D=null,G=null,J=null,I=null,q=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ae>=2);let ne=null,re={},Ce=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),$=new It().fromArray(Ce),ye=new It().fromArray(Ye);function Ie(R,ee,Z,me){let ue=new Uint8Array(4),de=n.createTexture();n.bindTexture(R,de),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Z;Oe++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ee+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return de}let ze={};ze[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(xr),Pn(!1),Bt(Bl),Se(n.CULL_FACE),hn(Js);function Se(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Fe(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Mt(R,ee){return u[R]!==ee?(n.bindFramebuffer(R,ee),u[R]=ee,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ee),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Be(R,ee){let Z=p,me=!1;if(R){Z=d.get(ee),Z===void 0&&(Z=[],d.set(ee,Z));let ue=R.textures;if(Z.length!==ue.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Oe=ue.length;de<Oe;de++)Z[de]=n.COLOR_ATTACHMENT0+de;Z.length=ue.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function gt(R){return _!==R?(n.useProgram(R),_=R,!0):!1}let Tt={[$s]:n.FUNC_ADD,[Wh]:n.FUNC_SUBTRACT,[Xh]:n.FUNC_REVERSE_SUBTRACT};Tt[qh]=n.MIN,Tt[Yh]=n.MAX;let ot={[Zh]:n.ZERO,[Yo]:n.ONE,[Jh]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[tu]:n.SRC_ALPHA_SATURATE,[jh]:n.DST_COLOR,[Kh]:n.DST_ALPHA,[$h]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[eu]:n.ONE_MINUS_DST_COLOR,[Qh]:n.ONE_MINUS_DST_ALPHA,[nu]:n.CONSTANT_COLOR,[iu]:n.ONE_MINUS_CONSTANT_COLOR,[su]:n.CONSTANT_ALPHA,[ru]:n.ONE_MINUS_CONSTANT_ALPHA};function hn(R,ee,Z,me,ue,de,Oe,tt,ce,ke){if(R===Js){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(Se(n.BLEND),m=!0),R!==qo){if(R!==g||ke!==P){if((S!==$s||w!==$s)&&(n.blendEquation(n.FUNC_ADD),S=$s,w=$s),ke)switch(R){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.ONE,n.ONE);break;case kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",R);break}else switch(R){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",R);break}C=null,T=null,A=null,x=null,b.set(0,0,0),U=0,g=R,P=ke}return}ue=ue||ee,de=de||Z,Oe=Oe||me,(ee!==S||ue!==w)&&(n.blendEquationSeparate(Tt[ee],Tt[ue]),S=ee,w=ue),(Z!==C||me!==T||de!==A||Oe!==x)&&(n.blendFuncSeparate(ot[Z],ot[me],ot[de],ot[Oe]),C=Z,T=me,A=de,x=Oe),(tt.equals(b)===!1||ce!==U)&&(n.blendColor(tt.r,tt.g,tt.b,ce),b.copy(tt),U=ce),g=R,P=!1}function Kt(R,ee){R.side===ti?Fe(n.CULL_FACE):Se(n.CULL_FACE);let Z=R.side===Cn;ee&&(Z=!Z),Pn(Z),R.blending===Cr&&R.transparent===!1?hn(Js):hn(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let me=R.stencilWrite;o.setTest(me),me&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),nn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pn(R){D!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),D=R)}function Bt(R){R!==Gh?(Se(n.CULL_FACE),R!==G&&(R===Bl?n.cullFace(n.BACK):R===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),G=R}function Mi(R){R!==J&&(H&&n.lineWidth(R),J=R)}function nn(R,ee,Z){R?(Se(n.POLYGON_OFFSET_FILL),(I!==ee||q!==Z)&&(I=ee,q=Z,a.getReversed()&&(ee=-ee,Z=-Z),n.polygonOffset(ee,Z))):Fe(n.POLYGON_OFFSET_FILL)}function Zn(R){R?Se(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Jn(R){R===void 0&&(R=n.TEXTURE0+Q-1),ne!==R&&(n.activeTexture(R),ne=R)}function $n(R,ee,Z){Z===void 0&&(ne===null?Z=n.TEXTURE0+Q-1:Z=ne);let me=re[Z];me===void 0&&(me={type:void 0,texture:void 0},re[Z]=me),(me.type!==R||me.texture!==ee)&&(ne!==Z&&(n.activeTexture(Z),ne=Z),n.bindTexture(R,ee||ze[R]),me.type=R,me.texture=ee)}function N(){let R=re[ne];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Kn(){try{n.compressedTexImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function ve(){try{n.texSubImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Ke(){try{n.texStorage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function E(){try{n.texStorage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function v(){try{n.texImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function k(){try{n.texImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function le(R){return f[R]!==void 0?f[R]:n.getParameter(R)}function te(R,ee){f[R]!==ee&&(n.pixelStorei(R,ee),f[R]=ee)}function fe(R){$.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function _e(R){ye.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ye.copy(R))}function K(R,ee){let Z=l.get(ee);Z===void 0&&(Z=new WeakMap,l.set(ee,Z));let me=Z.get(R);me===void 0&&(me=n.getUniformBlockIndex(ee,R.name),n.uniformBlockBinding(ee,me,me),Z.set(R,me))}function j(R,ee,Z){let ue=l.get(ee).get(R);c[ue]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Z),c[ue]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,re={},u={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,S=null,C=null,T=null,w=null,A=null,x=null,b=new ft(0,0,0),U=0,P=!1,D=null,G=null,J=null,I=null,q=null,$.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Fe,bindFramebuffer:Mt,drawBuffers:Be,useProgram:gt,setBlending:hn,setMaterial:Kt,setFlipSided:Pn,setCullFace:Bt,setLineWidth:Mi,setPolygonOffset:nn,setScissorTest:Zn,activeTexture:Jn,bindTexture:$n,unbindTexture:N,compressedTexImage2D:Kn,compressedTexImage3D:Ft,texImage2D:v,texImage3D:k,pixelStorei:te,getParameter:le,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Ke,texStorage3D:E,texSubImage2D:Ot,texSubImage3D:ve,compressedTexSubImage2D:Qt,compressedTexSubImage3D:He,scissor:fe,viewport:_e,reset:pe}}function C3(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):aa("canvas")}function S(E,v,k){let le=1,te=Ke(E);if((te.width>k||te.height>k)&&(le=k/Math.max(te.width,te.height)),le<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let fe=Math.floor(le*te.width),_e=Math.floor(le*te.height);u===void 0&&(u=g(fe,_e));let K=v?g(fe,_e):u;return K.width=fe,K.height=_e,K.getContext("2d").drawImage(E,0,0,fe,_e),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+_e+")."),K}else return"data"in E&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function C(E){return E.generateMipmaps}function T(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,v,k,le,te,fe=!1){if(E!==null){if(n[E]!==void 0)return n[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&_e&&(K=_e.R16_EXT),k===n.SHORT&&_e&&(K=_e.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),v===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&_e&&(K=_e.RG16_EXT),k===n.SHORT&&_e&&(K=_e.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&_e&&(K=_e.RGB16_EXT),k===n.SHORT&&_e&&(K=_e.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let j=fe?sa:ht.getTransfer(te);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=j===vt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&_e&&(K=_e.RGBA16_EXT),k===n.SHORT&&_e&&(K=_e.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(E,v){let k;return E?v===null||v===gi||v===Qs?k=n.DEPTH24_STENCIL8:v===ni?k=n.DEPTH32F_STENCIL8:v===Ir&&(k=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gi||v===Qs?k=n.DEPTH_COMPONENT24:v===ni?k=n.DEPTH_COMPONENT32F:v===Ir&&(k=n.DEPTH_COMPONENT16),k}function b(E,v){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function U(E){let v=new WeakRef(E);i.get(E).__ref=v,p.add(v),_.register(E,v,v)}function P(E){let v=i.get(E).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function D(E){J(E.target)}function G(E){I(E.target)}function J(E){E.removeEventListener("dispose",D),P(E),Q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",G),P(E),ae(E)}function q(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):J(v))}p.clear(),f.clear()}function Q(E){let v=i.get(E);if(v.__webglInit===void 0)return;let k=E.source,le=d.get(k);if(le){let te=le[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(E),Object.keys(le).length===0&&d.delete(k)}i.remove(E)}function H(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let k=E.source,le=d.get(k);delete le[v.__cacheKey],a.memory.textures--}function ae(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&J(k),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let fe=0;fe<v.__webglFramebuffer[te].length;fe++)n.deleteFramebuffer(v.__webglFramebuffer[te][fe]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let le=E.textures;for(let te=0,fe=le.length;te<fe;te++){let _e=i.get(le[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[te])}i.remove(E)}let Y=0;function ne(){Y=0}function re(){return Y}function Ce(E){Y=E}function Ye(){let E=Y;return E>=s.maxTextures&&We("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function $(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ye(E,v){let k=i.get(E);if(E.isVideoTexture&&Qt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let le=E.image;if(le===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function Ie(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Kt(k,E,v);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function ze(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Kt(k,E,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function Se(E,v){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Pn(k,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let Fe={[vr]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[bo]:n.MIRRORED_REPEAT},Mt={[Zt]:n.NEAREST,[lu]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},Be={[fu]:n.NEVER,[oc]:n.ALWAYS,[du]:n.LESS,[rc]:n.LEQUAL,[pu]:n.EQUAL,[ac]:n.GEQUAL,[mu]:n.GREATER,[gu]:n.NOTEQUAL};function gt(E,v){if(v.type===ni&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===on||v.magFilter===$o||v.magFilter===ya||v.magFilter===Qi||v.minFilter===on||v.minFilter===$o||v.minFilter===ya||v.minFilter===Qi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Fe[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Fe[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Fe[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Mt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Mt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Zt||v.minFilter!==ya&&v.minFilter!==Qi||v.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Tt(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",D),U(v));let le=v.source,te=d.get(le);te===void 0&&(te={},d.set(le,te));let fe=$(v);if(fe!==E.__cacheKey){te[fe]===void 0&&(te[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[fe].usedTimes++;let _e=te[E.__cacheKey];_e!==void 0&&(te[E.__cacheKey].usedTimes--,_e.usedTimes===0&&H(v)),E.__cacheKey=fe,E.__webglTexture=te[fe].texture}return k}function ot(E,v,k){return Math.floor(Math.floor(E/k)/v)}function hn(E,v,k,le){let fe=E.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,le,v.data);else{fe.sort((R,ee)=>R.start-ee.start);let _e=0;for(let R=1;R<fe.length;R++){let ee=fe[_e],Z=fe[R],me=ee.start+ee.count,ue=ot(Z.start,v.width,4),de=ot(ee.start,v.width,4);Z.start<=me+1&&ue===de&&ot(Z.start+Z.count-1,v.width,4)===ue?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++_e,fe[_e]=Z)}fe.length=_e+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let R=0,ee=fe.length;R<ee;R++){let Z=fe[R],me=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),de=me%v.width,Oe=Math.floor(me/v.width),tt=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,de,Oe,tt,ce,k,le,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Kt(E,v,k){let le=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=n.TEXTURE_3D);let te=Tt(E,v),fe=v.source;t.bindTexture(le,E.__webglTexture,n.TEXTURE0+k);let _e=i.get(fe);if(fe.version!==_e.__version||te===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=ht.getPrimaries(ht.workingColorSpace),ke=v.colorSpace===es?null:ht.getPrimaries(v.colorSpace),et=v.colorSpace===es||ce===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=S(v.image,!1,s.maxTextureSize);j=He(v,j);let pe=r.convert(v.format,v.colorSpace),R=r.convert(v.type),ee=A(v.internalFormat,pe,R,v.normalized,v.colorSpace,v.isVideoTexture);gt(le,v);let Z,me=v.mipmaps,ue=v.isVideoTexture!==!0,de=_e.__version===void 0||te===!0,Oe=fe.dataReady,tt=b(v,j);if(v.isDepthTexture)ee=x(v.format===ji,v.type),de&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,pe,R,null));else if(v.isDataTexture)if(me.length>0){ue&&de&&t.texStorage2D(n.TEXTURE_2D,tt,ee,me[0].width,me[0].height);for(let ce=0,ke=me.length;ce<ke;ce++)Z=me[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,R,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,pe,R,Z.data);v.generateMipmaps=!1}else ue?(de&&t.texStorage2D(n.TEXTURE_2D,tt,ee,j.width,j.height),Oe&&hn(v,j,pe,R)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,pe,R,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ee,me[0].width,me[0].height,j.depth);for(let ce=0,ke=me.length;ce<ke;ce++)if(Z=me[ce],v.format!==kn)if(pe!==null)if(ue){if(Oe)if(v.layerUpdates.size>0){let et=pc(Z.width,Z.height,v.format,v.type);for(let Me of v.layerUpdates){let St=Z.data.subarray(Me*et/Z.data.BYTES_PER_ELEMENT,(Me+1)*et/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Z.width,Z.height,1,pe,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,j.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ee,Z.width,Z.height,j.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,j.depth,pe,R,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ee,Z.width,Z.height,j.depth,0,pe,R,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&de&&t.texStorage2D(n.TEXTURE_2D,tt,ee,me[0].width,me[0].height);for(let ce=0,ke=me.length;ce<ke;ce++)Z=me[ce],v.format!==kn?pe!==null?ue?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,R,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,pe,R,Z.data)}else if(v.isDataArrayTexture)if(ue){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ee,j.width,j.height,j.depth),Oe)if(v.layerUpdates.size>0){let ce=pc(j.width,j.height,v.format,v.type);for(let ke of v.layerUpdates){let et=j.data.subarray(ke*ce/j.data.BYTES_PER_ELEMENT,(ke+1)*ce/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,j.width,j.height,1,pe,R,et)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,R,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,pe,R,j.data);else if(v.isData3DTexture)ue?(de&&t.texStorage3D(n.TEXTURE_3D,tt,ee,j.width,j.height,j.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,R,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,pe,R,j.data);else if(v.isFramebufferTexture){if(de)if(ue)t.texStorage2D(n.TEXTURE_2D,tt,ee,j.width,j.height);else{let ce=j.width,ke=j.height;for(let et=0;et<tt;et++)t.texImage2D(n.TEXTURE_2D,et,ee,ce,ke,0,pe,R,null),ce>>=1,ke>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),j.parentNode!==ce){ce.appendChild(j),f.add(v),ce.onpaint=ke=>{let et=ke.changedElements;for(let Me of f)et.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let et=n.RGBA,Me=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,Me,St,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&de){let ce=Ke(me[0]);t.texStorage2D(n.TEXTURE_2D,tt,ee,ce.width,ce.height)}for(let ce=0,ke=me.length;ce<ke;ce++)Z=me[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,pe,R,Z):t.texImage2D(n.TEXTURE_2D,ce,ee,pe,R,Z);v.generateMipmaps=!1}else if(ue){if(de){let ce=Ke(j);t.texStorage2D(n.TEXTURE_2D,tt,ee,ce.width,ce.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,R,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,pe,R,j);C(v)&&v.mipmapsAutoUpdate===!0&&T(le),_e.__version=fe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Pn(E,v,k){if(v.image.length!==6)return;let le=Tt(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let fe=i.get(te);if(te.version!==fe.__version||le===!0){t.activeTexture(n.TEXTURE0+k);let _e=ht.getPrimaries(ht.workingColorSpace),K=v.colorSpace===es?null:ht.getPrimaries(v.colorSpace),j=v.colorSpace===es||_e===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,ee=[];for(let Me=0;Me<6;Me++)!pe&&!R?ee[Me]=S(v.image[Me],!0,s.maxCubemapSize):ee[Me]=R?v.image[Me].image:v.image[Me],ee[Me]=He(v,ee[Me]);let Z=ee[0],me=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),de=A(v.internalFormat,me,ue,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,tt=fe.__version===void 0||le===!0,ce=te.dataReady,ke=b(v,Z);gt(n.TEXTURE_CUBE_MAP,v);let et;if(v.isDepthTexture){if(de=x(v.format===ji,v.type),tt)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,Z.width,Z.height,0,me,ue,null)}else if(pe){Oe&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,de,Z.width,Z.height);for(let Me=0;Me<6;Me++){et=ee[Me].mipmaps;for(let St=0;St<et.length;St++){let sn=et[St];v.format!==kn?me!==null?Oe?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St,0,0,sn.width,sn.height,me,sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St,de,sn.width,sn.height,0,sn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St,0,0,sn.width,sn.height,me,ue,sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St,de,sn.width,sn.height,0,me,ue,sn.data)}}}else{if(et=v.mipmaps,Oe&&tt){et.length>0&&ke++;let Me=Ke(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,de,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(R){Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ee[Me].width,ee[Me].height,me,ue,ee[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,ee[Me].width,ee[Me].height,0,me,ue,ee[Me].data);for(let St=0;St<et.length;St++){let os=et[St].image[Me].image;Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St+1,0,0,os.width,os.height,me,ue,os.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St+1,de,os.width,os.height,0,me,ue,os.data)}}else{Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,ue,ee[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,me,ue,ee[Me]);for(let St=0;St<et.length;St++){let sn=et[St];Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St+1,0,0,me,ue,sn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,St+1,de,me,ue,sn.image[Me])}}}C(v)&&v.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),fe.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Bt(E,v,k,le,te,fe){let _e=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=A(k.internalFormat,_e,K,k.normalized,k.colorSpace),pe=i.get(v),R=i.get(k);if(R.__renderTarget=v,!pe.__hasExternalTextures){let ee=Math.max(1,v.width>>fe),Z=Math.max(1,v.height>>fe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,j,ee,Z,v.depth,0,_e,K,null):t.texImage2D(te,fe,j,ee,Z,0,_e,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,te,R.__webglTexture,0,Ot(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,te,R.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mi(E,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let le=v.depthTexture,te=le&&le.isDepthTexture?le.type:null,fe=x(v.stencilBuffer,te),_e=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(v),fe,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(v),fe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,fe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,E)}else{let le=v.textures;for(let te=0;te<le.length;te++){let fe=le[te],_e=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),j=A(fe.internalFormat,_e,K,fe.normalized,fe.colorSpace);ve(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(v),j,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nn(E,v,k){let le=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let fe=le?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||fe.width!==v.width||fe.height!==v.height)&&(fe.width=v.width,fe.height=v.height,v.depthTexture.needsUpdate=!0),le?Se(v.depthTexture,0):ye(v.depthTexture,0);let _e=te.__webglTexture,K=Ot(v),j=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,pe=v.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ji)ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,_e,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,_e,0);else if(v.depthTexture.format===ji)ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,_e,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(E){let v=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let le=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",te)};le.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=le}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let le=0;le<6;le++)nn(v.__webglFramebuffer[le],E,le);else E.texture.mipmaps.length>0?nn(v.__webglFramebuffer[0],E,0):nn(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=n.createRenderbuffer(),Mi(v.__webglDepthbuffer[le],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Mi(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(E,v,k){let le=i.get(E);v!==void 0&&Bt(le.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Zn(E)}function $n(E){let v=E.texture,k=i.get(E),le=i.get(v);E.addEventListener("dispose",G),U(E);let te=E.textures,fe=E.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=v.version,a.memory.textures++),fe){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[K][j]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(_e)for(let K=0,j=te.length;K<j;K++){let pe=i.get(te[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ve(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let j=te[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let pe=r.convert(j.format,j.colorSpace),R=r.convert(j.type),ee=A(j.internalFormat,pe,R,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),Z=Ot(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Mi(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),gt(n.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Bt(k.__webglFramebuffer[K][j],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Bt(k.__webglFramebuffer[K],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(v)?T(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let K=0,j=te.length;K<j;K++){let pe=te[K],R=i.get(pe),ee=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,R.__webglTexture),gt(ee,pe),Bt(k.__webglFramebuffer,E,pe,n.COLOR_ATTACHMENT0+K,ee,0),C(pe)&&T(ee)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,le.__webglTexture),gt(K,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Bt(k.__webglFramebuffer[j],E,v,n.COLOR_ATTACHMENT0,K,j);else Bt(k.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,K,0);C(v)?T(K):v.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Zn(E)}function N(E){let v=E.textures;for(let k=0,le=v.length;k<le;k++){let te=v[k];if(C(te)&&te.mipmapsAutoUpdate===!0){let fe=w(E),_e=i.get(te).__webglTexture;t.bindTexture(fe,_e),T(fe),t.unbindTexture()}}}let Kn=[];function Ft(E){if(E.samples>0){if(ve(E)===!1){let v=E.textures,k=E.width,le=E.height,te=n.COLOR_BUFFER_BIT,fe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(E),K=v.length>1;if(K)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let R=i.get(v[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,k,le,0,0,k,le,te,n.NEAREST),c===!0&&(Kn.length=0,Kn.push(n.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Kn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let R=i.get(v[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ot(E){return Math.min(s.maxSamples,E.samples)}function ve(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function He(E,v){let k=E.colorSpace,le=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==ia&&k!==es&&(ht.getTransfer(k)===vt?(le!==kn||te!==Rn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",k)),v}function Ke(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ye,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=Ce,this.setTexture2D=ye,this.setTexture2DArray=Ie,this.setTexture3D=ze,this.setTextureCube=Se,this.rebindTextures=Jn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=ve,this.dispose=q}function R3(n,e){function t(i,s=es){let r,a=ht.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ec)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ql)return n.BYTE;if(i===jl)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Ko)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===nc)return n.ALPHA;if(i===ic)return n.RGB;if(i===kn)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===e0)return n.RED;if(i===t0)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===n0)return n.RG_INTEGER;if(i===i0)return n.RGBA_INTEGER;if(i===Sa||i===Ma||i===ba||i===Ta)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===s0||i===r0||i===a0||i===o0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===s0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===r0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===a0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===o0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===l0||i===c0||i===h0||i===u0||i===f0||i===Ea||i===d0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===l0||i===c0)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===h0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===u0)return r.COMPRESSED_R11_EAC;if(i===f0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===d0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===p0||i===m0||i===g0||i===_0||i===x0||i===v0||i===y0||i===S0||i===M0||i===b0||i===T0||i===E0||i===A0||i===w0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===p0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===m0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===g0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===x0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===v0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===y0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===S0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===M0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===b0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===T0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===E0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===A0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===w0)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===C0||i===R0||i===I0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===C0)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===R0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===I0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===P0||i===L0||i===Aa||i===D0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===P0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===L0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===D0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var I3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P3=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:I3,fragmentShader:P3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new _s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Cc,g={},S=t.getContextAttributes(),C=null,T=null,w=[],A=[],x=new ut,b=null,U=null,P=new An;P.viewport=new It;let D=new An;D.viewport=new It;let G=[P,D],J=new Wo,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ye=w[$];return ye===void 0&&(ye=new Mr,w[$]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function($){let ye=w[$];return ye===void 0&&(ye=new Mr,w[$]=ye),ye.getGripSpace()},this.getHand=function($){let ye=w[$];return ye===void 0&&(ye=new Mr,w[$]=ye),ye.getHandSpace()};function Q($){let ye=A.indexOf($.inputSource);if(ye===-1)return;let Ie=w[ye];Ie!==void 0&&(Ie.update($.inputSource,$.frame,l||a),Ie.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ae);for(let $=0;$<w.length;$++){let ye=A[$];ye!==null&&(A[$]=null,w[$].disconnect(ye))}I=null,q=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(C),d=null,u=null,f=null,s=null,T=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ze=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=S.stencil?ji:Ji,ze=S.stencil?Qs:gi);let Fe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new wn(u.textureWidth,u.textureHeight,{format:kn,type:Rn,depthTexture:new Ki(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new wn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae($){for(let ye=0;ye<$.removed.length;ye++){let Ie=$.removed[ye],ze=A.indexOf(Ie);ze>=0&&(A[ze]=null,w[ze].disconnect(Ie))}for(let ye=0;ye<$.added.length;ye++){let Ie=$.added[ye],ze=A.indexOf(Ie);if(ze===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=A.length){A.push(Ie),ze=Fe;break}else if(A[Fe]===null){A[Fe]=Ie,ze=Fe;break}if(ze===-1)break}let Se=w[ze];Se&&Se.connect(Ie)}}function Y($,ye){ye===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ye.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ye=$.near,Ie=$.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),J.near=D.near=P.near=ye,J.far=D.far=P.far=Ie,(I!==J.near||q!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),I=J.near,q=J.far),J.layers.mask=$.layers.mask|6,P.layers.mask=J.layers.mask&-5,D.layers.mask=J.layers.mask&-3;let ze=$.parent,Se=J.cameras;Y(J,ze);for(let Fe=0;Fe<Se.length;Fe++)Y(Se[Fe],ze);J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),ne($,J,ze)};function ne($,ye,Ie){Ie===null?$.matrix.copy(ye.matrixWorld):($.matrix.copy(Ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(ye.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ye.projectionMatrix),$.projectionMatrixInverse.copy(ye.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function($){return g[$]};let re=null;function Ce($,ye){if(h=ye.getViewerPose(l||a),p=ye,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ze=!1;Ie.length!==J.cameras.length&&(J.cameras.length=0,ze=!0);for(let Be=0;Be<Ie.length;Be++){let gt=Ie[Be],Tt=null;if(d!==null)Tt=d.getViewport(gt);else{let hn=f.getViewSubImage(u,gt);Tt=hn.viewport,Be===0&&(e.setRenderTargetTextures(T,hn.colorTexture,hn.depthStencilTexture),e.setRenderTarget(T))}let ot=G[Be];ot===void 0&&(ot=new An,ot.layers.enable(Be),ot.viewport=new It,G[Be]=ot),ot.matrix.fromArray(gt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(gt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Be===0&&(J.matrix.copy(ot.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),ze===!0&&J.cameras.push(ot)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Be=f.getDepthInformation(Ie[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Be=0;Be<Ie.length;Be++){let gt=Ie[Be].camera;if(gt){let Tt=g[gt];Tt||(Tt=new pa,g[gt]=Tt);let ot=f.getCameraImage(gt);Tt.sourceTexture=ot}}}}for(let Ie=0;Ie<w.length;Ie++){let ze=A[Ie],Se=w[Ie];ze!==null&&Se!==void 0&&Se.update(ze,ye,l||a)}re&&re($,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Ye=new Zu;Ye.setAnimationLoop(Ce),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}},L3=new Dt,rf=new Je;rf.set(-1,0,0,0,1,0,0,0,1);function D3(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,uc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,C,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,S,C):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,T=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N3(n,e,t,i){let s={},r={};function a(S,C){let T=C.program;i.uniformBlockBinding(S,T,s[S.id])}function o(S,C){let T=s[S.id];T===void 0&&(p(S),T=c(S),s[S.id]=T,S.addEventListener("dispose",m));let w=C.program;i.updateUBOMapping(S,w);let A=e.render.frame;r[S.id]!==A&&(l(S),r[S.id]=A)}function c(S){let C=n.createBuffer(),T=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(S){let C=s[S.id],T=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let A=0,x=T.length;A<x;A++){let b=T[A];if(Array.isArray(b))for(let U=0,P=b.length;U<P;U++)h(b[U],A,U,w);else h(b,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,C,T,w){if(u(S,C,T,w)===!0){let A=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let U=0;U<x.length;U++){let P=x[U],D=_(P,!0);f(P,S.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,S.__data)}}function f(S,C,T){typeof S=="number"||typeof S=="boolean"?C[T]=S:S.isMatrix3?(C[T]=S.elements[0],C[T+1]=S.elements[1],C[T+2]=S.elements[2],C[T+3]=0,C[T+4]=S.elements[3],C[T+5]=S.elements[4],C[T+6]=S.elements[5],C[T+7]=0,C[T+8]=S.elements[6],C[T+9]=S.elements[7],C[T+10]=S.elements[8],C[T+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-T),T):S.toArray(C,T)}function u(S,C,T,w){let A=S.value,x=C+"_"+T;if(Array.isArray(A)){w[x]===void 0&&(w[x]=[]);let b=w[x],U=!1;for(let P=0;P<A.length;P++)d(A[P],b,P)===!0&&(U=!0);return U}return d(A,w,x)}function d(S,C,T){if(C[T]===void 0)return typeof S=="number"||typeof S=="boolean"?C[T]=S:ArrayBuffer.isView(S)?C[T]=S.slice():C[T]=S.clone(),!0;{let w=C[T];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return C[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){let C=S.uniforms,T=0,w=16;for(let x=0,b=C.length;x<b;x++){let U=Array.isArray(C[x])?C[x]:[C[x]];for(let P=0,D=U.length;P<D;P++){let G=U[P],J=Array.isArray(G.value)?G.value:[G.value],I=Array.isArray(C[x])||Array.isArray(G.value),q=T;for(let H=0,ae=J.length;H<ae;H++){let Y=J[H],ne=_(Y,I),re=T%w,Ce=re%ne.boundary,Ye=re+Ce;T+=Ce,Ye!==0&&w-Ye<ne.storage&&(T+=w-Ye),H===0&&(q=T),T+=ne.storage}let Q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Q((T-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let A=T%w;return A>0&&(T+=w-A),S.__size=T,S.__cache={},this}function _(S,C){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):We("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let C=S.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var U3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function F3(){return Ri===null&&(Ri=new qs(U3,16,16,Ms,zn),Ri.name="DFG_LUT",Ri.minFilter=on,Ri.magFilter=on,Ri.wrapS=Ti,Ri.wrapT=Ti,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var B0=class{constructor(e={}){let{canvas:t=xu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Rn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,m=new Set([i0,n0,t0]),g=new Set([Rn,gi,Ir,Qs,Qo,jo]),S=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},w=null,A=null,x=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,G=null,J=null,I=null,q=null;this._outputColorSpace=En;let Q=0,H=0,ae=null,Y=-1,ne=null,re=new It,Ce=new It,Ye=null,$=new ft(0),ye=0,Ie=t.width,ze=t.height,Se=1,Fe=null,Mt=null,Be=new It(0,0,Ie,ze),gt=new It(0,0,Ie,ze),Tt=!1,ot=new Zs,hn=new Io,Kt=!1,Pn=!1,Bt=new Dt,Mi=new X,nn=new It,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function $n(){return ae===null?Se:1}let N=i;function Kn(y,L){return t.getContext(y,L)}let Ft,Ot,ve,Qt,He,Ke,E,v,k,le,te,fe,_e,K,j,pe,R,ee,Z,me,ue,de,Oe;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let L="webgl2";if(N=Kn(L,y),N===null)throw Kn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(y){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ze("WebGLRenderer: "+y.message),y}function tt(){Ft=new Y1(N),Ft.init(),ue=new R3(N,Ft),Ot=new F1(N,Ft,e,ue),ve=new w3(N,Ft),Ot.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),J=N.createFramebuffer(),I=N.createFramebuffer(),q=N.createFramebuffer(),Qt=new $1(N),He=new d3,Ke=new C3(N,Ft,ve,He,Ot,ue,Qt),E=new q1(P),v=new Qd(N),de=new N1(N,v),k=new Z1(N,v,Qt,de),le=new Q1(N,k,v,de,Qt),ee=new K1(N,Ot,Ke),j=new O1(He),te=new f3(P,E,Ft,Ot,de,j),fe=new D3(P,He),_e=new m3,K=new S3(Ft),R=new D1(P,E,ve,le,p,c),pe=new A3(P,le,Ot),Oe=new N3(N,Qt,Ot,ve),Z=new U1(N,Ft,Qt),me=new J1(N,Ft,Qt),Qt.programs=te.programs,P.capabilities=Ot,P.extensions=Ft,P.properties=He,P.renderLists=_e,P.shadowMap=pe,P.state=ve,P.info=Qt}_!==Rn&&(U=new eg(_,t.width,t.height,o,s,r));let ce=new Rc(P,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Ft.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ft.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(y){y!==void 0&&(Se=y,this.setSize(Ie,ze,!1))},this.getSize=function(y){return y.set(Ie,ze)},this.setSize=function(y,L,W=!0){if(ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=y,ze=L,t.width=Math.floor(y*Se),t.height=Math.floor(L*Se),W===!0&&(t.style.width=y+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Ie*Se,ze*Se).floor()},this.setDrawingBufferSize=function(y,L,W){Ie=y,ze=L,Se=W,t.width=Math.floor(y*W),t.height=Math.floor(L*W),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(_===Rn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(Be)},this.setViewport=function(y,L,W,z){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,L,W,z),ve.viewport(re.copy(Be).multiplyScalar($n()).round())},this.getScissor=function(y){return y.copy(gt)},this.setScissor=function(y,L,W,z){y.isVector4?gt.set(y.x,y.y,y.z,y.w):gt.set(y,L,W,z),ve.scissor(Ce.copy(gt).multiplyScalar($n()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(y){ve.setScissorTest(Tt=y)},this.setOpaqueSort=function(y){Fe=y},this.setTransparentSort=function(y){Mt=y},this.getClearColor=function(y){return y.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,W=!0){let z=0;if(y){let V=!1;if(ae!==null){let xe=ae.texture.format;V=m.has(xe)}if(V){let xe=ae.texture.type,Pe=g.has(xe),ge=R.getClearColor(),Ae=R.getClearAlpha(),Ne=ge.r,Qe=ge.g,lt=ge.b;Pe?(S[0]=Ne,S[1]=Qe,S[2]=lt,S[3]=Ae,N.clearBufferuiv(N.COLOR,0,S)):(C[0]=Ne,C[1]=Qe,C[2]=lt,C[3]=Ae,N.clearBufferiv(N.COLOR,0,C))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R.dispose(),_e.dispose(),K.dispose(),Ke.dispose(),He.dispose(),E.dispose(),le.dispose(),k.dispose(),de.dispose(),Oe.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",lh),ce.removeEventListener("sessionend",ch),Fs.stop()};function ke(y){y.preventDefault(),cc("WebGLRenderer: Context Lost."),D=!0}function et(){cc("WebGLRenderer: Context Restored."),D=!1;let y=Qt.autoReset,L=pe.enabled,W=pe.autoUpdate,z=pe.needsUpdate,V=pe.type;tt(),Qt.autoReset=y,pe.enabled=L,pe.autoUpdate=W,pe.needsUpdate=z,pe.type=V}function Me(y){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function St(y){let L=y.target;L.removeEventListener("dispose",St),sn(L)}function sn(y){os(y),He.remove(y)}function os(y){let L=He.get(y).programs;L!==void 0&&(L.forEach(function(W){te.releaseProgram(W)}),y.isShaderMaterial&&te.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,W,z,V,xe){L===null&&(L=Zn);let Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=hd(y,L,W,z,V);ve.setMaterial(z,Pe);let Ae=W.index,Ne=1;if(z.wireframe===!0){if(Ae=k.getWireframeAttribute(W),Ae===void 0)return;Ne=2}let Qe=W.drawRange,lt=W.attributes.position,Le=Qe.start*Ne,ct=(Qe.start+Qe.count)*Ne;xe!==null&&(Le=Math.max(Le,xe.start*Ne),ct=Math.min(ct,(xe.start+xe.count)*Ne)),Ae!==null?(Le=Math.max(Le,0),ct=Math.min(ct,Ae.count)):lt!=null&&(Le=Math.max(Le,0),ct=Math.min(ct,lt.count));let qt=ct-Le;if(qt<0||qt===1/0)return;de.setup(V,z,ge,W,Ae);let Rt,Et=Z;if(Ae!==null&&(Rt=v.get(Ae),Et=me,Et.setIndex(Rt)),V.isMesh)z.wireframe===!0?(ve.setLineWidth(z.wireframeLinewidth*$n()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(V.isLine){let mn=z.linewidth;mn===void 0&&(mn=1),ve.setLineWidth(mn*$n()),V.isLineSegments?Et.setMode(N.LINES):V.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else V.isPoints?Et.setMode(N.POINTS):V.isSprite&&Et.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let mn=V._multiDrawStarts,De=V._multiDrawCounts,Tn=V._multiDrawCount,xt=Ae?v.get(Ae).bytesPerElement:1,Os=He.get(z).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)Os.setValue(N,"_gl_DrawID",gn),Et.render(mn[gn]/xt,De[gn])}else if(V.isInstancedMesh)Et.renderInstances(Le,qt,V.count);else if(W.isInstancedBufferGeometry){let mn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,mn);Et.renderInstances(Le,qt,De)}else Et.render(Le,qt)};function oh(y,L,W,z){G!==null&&y.isNodeMaterial&&G.setObject(z,y),Kt===!0&&j.setState(y,W,!1),y.transparent===!0&&y.side===ti&&y.forceSinglePass===!1?(y.side=Cn,y.needsUpdate=!0,Zr(y,L,z),y.side=Ss,y.needsUpdate=!0,Zr(y,L,z),y.side=ti):Zr(y,L,z)}this.compile=function(y,L,W=null){W===null&&(W=y),G!==null&&G.renderStart(y,L,W),A=K.get(W),A.init(L),b.push(A),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),y!==W&&y.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Pn=this.localClippingEnabled,Kt=j.init(this.clippingPlanes,Pn),Kt===!0&&j.setGlobalState(this.clippingPlanes,L),G!==null&&pe.render(A.state.shadowsArray,W,L);let z=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let ge=xe[Pe];oh(ge,W,L,V),z.add(ge)}else oh(xe,W,L,V),z.add(xe)}),A=b.pop(),G!==null&&G.renderEnd(),z},this.compileAsync=function(y,L,W=null){let z=this.compile(y,L,W);return new Promise(V=>{function xe(){if(z.forEach(function(Pe){let Ae=He.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(Pe)}),z.size===0){V(y);return}setTimeout(xe,10)}Ft.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let cl=null;function ld(y){cl&&cl(y)}function lh(){Fs.stop()}function ch(){Fs.start()}let Fs=new Zu;Fs.setAnimationLoop(ld),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(y){cl=y,ce.setAnimationLoop(y),y===null?Fs.stop():Fs.start()},ce.addEventListener("sessionstart",lh),ce.addEventListener("sessionend",ch),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(y,L);let W=ce.enabled===!0&&ce.isPresenting===!0,z=U!==null&&(ae===null||W)&&U.begin(P,ae);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(L),L=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,L,ae),A=K.get(y,b.length),A.init(L),A.state.textureUnits=Ke.getTextureUnits(),b.push(A),Bt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?hn.setFromArrayCamera(L):ot.setFromProjectionMatrix(Bt,jn,L.reversedDepth),Pn=this.localClippingEnabled,Kt=j.init(this.clippingPlanes,Pn),w=_e.get(y,x.length),w.init(),x.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&hl(Pe,L,-1/0,P.sortObjects)}hl(y,L,0,P.sortObjects),w.finish(),G!==null&&G.updateLights(A.state.lightsArray),P.sortObjects===!0&&w.sort(Fe,Mt),Jn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Jn&&R.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&j.beginShadows();let V=A.state.shadowsArray;if(pe.render(V,y,L),Kt===!0&&j.endShadows(),(z&&U.hasRenderPass())===!1){let Pe=w.opaque,ge=w.transmissive;if(A.setupLights(),L.isArrayCamera){let Ae=L.cameras;if(ge.length>0)for(let Ne=0,Qe=Ae.length;Ne<Qe;Ne++){let lt=Ae[Ne];uh(Pe,ge,y,lt)}Jn&&R.render(y);for(let Ne=0,Qe=Ae.length;Ne<Qe;Ne++){let lt=Ae[Ne];hh(w,y,lt,lt.viewport)}}else ge.length>0&&uh(Pe,ge,y,L),Jn&&R.render(y),hh(w,y,L)}ae!==null&&H===0&&(Ke.updateMultisampleRenderTarget(ae),Ke.updateRenderTargetMipmap(ae)),z&&U.end(P),y.isScene===!0&&y.onAfterRender(P,y,L),de.resetDefaultState(),Y=-1,ne=null,b.pop(),b.length>0?(A=b[b.length-1],Ke.setTextureUnits(A.state.textureUnits),Kt===!0&&j.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,G!==null&&G.renderEnd()};function hl(y,L,W,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let Pe=L.isArrayCamera?hn:ot;if(!y.frustumCulled||y.intersectsFrustum(Pe)){z&&nn.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Bt);let ge=le.update(y),Ae=y.material;Ae.visible&&w.push(y,ge,Ae,W,nn.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Pe=L.isArrayCamera?hn:ot;if(!y.frustumCulled||y.intersectsFrustum(Pe)){let ge=le.update(y),Ae=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),nn.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),nn.copy(ge.boundingSphere.center)),nn.applyMatrix4(y.matrixWorld).applyMatrix4(Bt)),Array.isArray(Ae)){let Ne=ge.groups;for(let Qe=0,lt=Ne.length;Qe<lt;Qe++){let Le=Ne[Qe],ct=Ae[Le.materialIndex];ct&&ct.visible&&w.push(y,ge,ct,W,nn.z,Le,L)}}else Ae.visible&&w.push(y,ge,Ae,W,nn.z,null,L)}}}let xe=y.children;for(let Pe=0,ge=xe.length;Pe<ge;Pe++)hl(xe[Pe],L,W,z)}function hh(y,L,W,z){let{opaque:V,transmissive:xe,transparent:Pe}=y;A.setupLightsView(W),Kt===!0&&j.setGlobalState(P.clippingPlanes,W),z&&ve.viewport(re.copy(z)),V.length>0&&Wa(V,L,W),xe.length>0&&Wa(xe,L,W),Pe.length>0&&Wa(Pe,L,W),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function uh(y,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){let Le=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:Le?zn:Rn,minFilter:Qi,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let xe=A.state.transmissionRenderTarget[z.id],Pe=z.viewport||re;xe.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);let ge=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Ne=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor($),ye=P.getClearAlpha(),ye<1&&P.setClearColor(16777215,.5),P.clear(),Jn&&R.render(W);let Qe=P.toneMapping;P.toneMapping=Ci;let lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),Kt===!0&&j.setGlobalState(P.clippingPlanes,z),Wa(y,W,z),Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ct=0,qt=L.length;ct<qt;ct++){let Rt=L[ct],{object:Et,geometry:mn,material:De,group:Tn}=Rt;if(De.side===ti&&Et.layers.test(z.layers)){let xt=De.side;De.side=Cn,De.needsUpdate=!0,fh(Et,W,z,mn,De,Tn),De.side=xt,De.needsUpdate=!0,Le=!0}}Le===!0&&(Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe))}P.setRenderTarget(ge,Ae,Ne),P.setClearColor($,ye),lt!==void 0&&(z.viewport=lt),P.toneMapping=Qe}function Wa(y,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let V=0,xe=y.length;V<xe;V++){let Pe=y[V],{object:ge,geometry:Ae,group:Ne}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&z!==null&&(Qe=z),ge.layers.test(W.layers)&&fh(ge,L,W,Ae,Qe,Ne)}}function fh(y,L,W,z,V,xe){G!==null&&V.isNodeMaterial&&G.setObject(y,V),y.onBeforeRender(P,L,W,z,V,xe),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(P,L,W,z,y,xe),V.transparent===!0&&V.side===ti&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,P.renderBufferDirect(W,L,z,V,y,xe),V.side=Ss,V.needsUpdate=!0,P.renderBufferDirect(W,L,z,V,y,xe),V.side=ti):P.renderBufferDirect(W,L,z,V,y,xe),y.onAfterRender(P,L,W,z,V,xe)}function dh(y){let L=0;for(let W of y)W.texture!==null&&L++;return L}function Zr(y,L,W){L.isScene!==!0&&(L=Zn);let z=He.get(y),V=A.state.lights,xe=A.state.shadowsArray,Pe=V.state.version,ge=te.getParameters(y,V.state,xe,L,W,A.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ge),Ne=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=E.get(y.envMap||z.environment,Qe),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",St),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let lt=Ne.get(Ae);if(lt!==void 0){if(z.currentProgram===lt&&z.lightsStateVersion===Pe)return mh(y,ge),lt}else ge.uniforms=te.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,W,ge),y.onBeforeCompile(ge,P),lt=te.acquireProgram(ge,Ae),Ne.set(Ae,lt),z.uniforms=ge.uniforms;let Le=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=j.uniform),mh(y,ge),z.needsLights=fd(y),z.lightsStateVersion=Pe,z.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=dh(A.state.lightProbeGridArray),z.currentProgram=lt,z.uniformsList=null,lt}function cd(y,L,W,z,V){let xe=He.get(y),Pe=xe.currentProgram.id+","+z+","+V,ge=xe.programVariants.get(Pe);return ge===void 0?(ge=Zr(y,L,W),xe.programVariants.set(Pe,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=z,xe.toneMapping=V),ge}function ph(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Pr.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function mh(y,L){let W=He.get(y);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function hd(y,L,W,z,V){L.isScene!==!0&&(L=Zn),Ke.resetTextureUnits();let xe=L.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ge=ae===null?P.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ht.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=E.get(z.envMap||Pe,Ae),Qe=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,lt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,qt=!!W.morphAttributes.color,Rt=Ci;z.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mn=Et!==void 0?Et.length:0,De=He.get(z),Tn=A.state.lights;if(Kt===!0&&(Pn===!0||y!==ne)){let zt=y===ne&&z.id===Y;j.setState(z,y,zt)}let xt=!1,Os=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==Tn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Ne||z.fog===!0&&De.fog!==xe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==j.numPlanes||De.numIntersection!==j.numIntersection)||De.vertexAlphas!==Qe||De.vertexTangents!==lt||De.morphTargets!==Le||De.morphNormals!==ct||De.morphColors!==qt||De.morphTargetsCount!==mn||De.numLightProbeGrids!==dh(A.state.lightProbeGridArray)?xt=!0:(De.outputColorSpace!==ge||De.toneMapping!==Rt)&&(Os=!0):(xt=!0,De.__version=z.version);let gn=De.currentProgram;(xt===!0||Os===!0)&&(gn=Os===!0?cd(z,L,V,ge,Rt):Zr(z,L,V),G&&z.isNodeMaterial&&G.onUpdateProgram(z,gn,De));let Xa=!1,ls=!1,Bs=!1,_t=gn.getUniforms(),un=De.uniforms;if(ve.useProgram(gn.program)&&(Xa=!0,ls=!0,Bs=!0),z.id!==Y&&(Y=z.id,ls=!0),Xa||ne!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",y.projectionMatrix),_t.setValue(N,"viewMatrix",y.matrixWorldInverse);let rn=_t.map.cameraPosition;rn!==void 0&&rn.setValue(N,Mi.setFromMatrixPosition(y.matrixWorld)),Ot.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_t.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,ls=!0,Bs=!0)}if(De.needsLights&&(Tn.state.sunShadowMap.length>0&&_t.setValue(N,"sunShadowMap",Tn.state.sunShadowMap,Ke),Tn.state.directionalShadowMap.length>0&&_t.setValue(N,"directionalShadowMap",Tn.state.directionalShadowMap,Ke),Tn.state.spotShadowMap.length>0&&_t.setValue(N,"spotShadowMap",Tn.state.spotShadowMap,Ke),Tn.state.pointShadowMap.length>0&&_t.setValue(N,"pointShadowMap",Tn.state.pointShadowMap,Ke)),V.isSkinnedMesh){_t.setOptional(N,V,"bindMatrix"),_t.setOptional(N,V,"bindMatrixInverse");let zt=V.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),_t.setValue(N,"boneTexture",zt.boneTexture,Ke))}V.isBatchedMesh&&(_t.setOptional(N,V,"batchingTexture"),_t.setValue(N,"batchingTexture",V._matricesTexture,Ke),_t.setOptional(N,V,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",V._indirectTexture,Ke),_t.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",V._colorsTexture,Ke));let hi=W.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ee.update(V,W,gn),(ls||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,_t.setValue(N,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(un.envMapIntensity.value=L.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=F3()),ls){if(_t.setValue(N,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&ud(un,Bs),xe&&z.fog===!0&&fe.refreshFogUniforms(un,xe),fe.refreshMaterialUniforms(un,z,Se,ze,A.state.transmissionRenderTarget[y.id]),De.needsLights&&De.numLightProbeGrids>0){let zt=T,rn=0;for(let Vi of A.state.lightProbeGridArray)Vi.texture!==null&&(zt.textures[rn]=Vi.texture,zt.min[rn]=Vi.boundingBox.min,zt.max[rn]=Vi.boundingBox.max,zt.resolution[rn]=Vi.resolution,rn++);for(let Vi in zt)zt[Vi].length=rn;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}Pr.upload(N,ph(De),un,Ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pr.upload(N,ph(De),un,Ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_t.setValue(N,"center",V.center),_t.setValue(N,"modelViewMatrix",V.modelViewMatrix),_t.setValue(N,"normalMatrix",V.normalMatrix),_t.setValue(N,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let zt=z.uniformsGroups;for(let rn=0,Vi=zt.length;rn<Vi;rn++){let _h=zt[rn];Oe.update(_h,gn),Oe.bind(_h,gn)}}return gn}function ud(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function fd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(y,L,W){let z=He.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),He.get(y.texture).__webglTexture=L,He.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let W=He.get(y);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,W=0){ae=y,Q=L,H=W;let z=null,V=!1,xe=!1;if(y){let ge=He.get(y);if(ge.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(y.viewport),Ce.copy(y.scissor),Ye=y.scissorTest,ve.viewport(re),ve.scissor(Ce),ve.setScissorTest(Ye),Y=-1;return}else if(ge.__webglFramebuffer===void 0)Ke.setupRenderTarget(y);else if(ge.__hasExternalTextures)Ke.rebindTextures(y,He.get(y.texture).__webglTexture,He.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Qe=y.depthTexture;if(ge.__boundDepthTexture!==Qe){if(Qe!==null&&He.has(Qe)&&(y.width!==Qe.image.width||y.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);let Ne=He.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[L])?z=Ne[L][W]:z=Ne[L],V=!0):y.samples>0&&Ke.useMultisampledRTT(y)===!1?z=He.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[W]:z=Ne,re.copy(y.viewport),Ce.copy(y.scissor),Ye=y.scissorTest}else re.copy(Be).multiplyScalar(Se).floor(),Ce.copy(gt).multiplyScalar(Se).floor(),Ye=Tt;if(W!==0&&(z=J),ve.bindFramebuffer(N.FRAMEBUFFER,z)&&ve.drawBuffers(y,z),ve.viewport(re),ve.scissor(Ce),ve.setScissorTest(Ye),V){let ge=He.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,W)}else if(xe){let ge=L;for(let Ae=0;Ae<y.textures.length;Ae++){let Ne=He.get(y.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,W,ge)}}else if(y!==null&&W!==0){let ge=He.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,W)}Y=-1};function gh(y){let L=He.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=Ot.textureFormatReadable(y.format),L.__typeReadable=Ot.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,W,z,V,xe,Pe,ge=0){if(!(y&&y.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ve.bindFramebuffer(N.FRAMEBUFFER,Ae);try{let Ne=y.textures[ge],Qe=Ne.format,lt=Ne.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge);let Le=gh(Ne);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&W>=0&&W<=y.height-V&&N.readPixels(L,W,z,V,ue.convert(Qe),ue.convert(lt),xe)}finally{let Ne=ae!==null?He.get(ae).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,L,W,z,V,xe,Pe,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(L>=0&&L<=y.width-z&&W>=0&&W<=y.height-V){ve.bindFramebuffer(N.FRAMEBUFFER,Ae);let Ne=y.textures[ge],Qe=Ne.format,lt=Ne.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge);let Le=gh(Ne);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),N.readPixels(L,W,z,V,ue.convert(Qe),ue.convert(lt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let qt=ae!==null?He.get(ae).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,qt);let Rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yu(N,Rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ct),N.deleteSync(Rt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,W=0){let z=Math.pow(2,-W),V=Math.floor(y.image.width*z),xe=Math.floor(y.image.height*z),Pe=L!==null?L.x:0,ge=L!==null?L.y:0;Ke.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Pe,ge,V,xe),ve.unbindTexture()},this.copyTextureToTexture=function(y,L,W=null,z=null,V=0,xe=0){let Pe,ge,Ae,Ne,Qe,lt,Le,ct,qt,Rt=y.isCompressedTexture?y.mipmaps[xe]:y.image;if(W!==null)Pe=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,Qe=W.min.y,lt=W.isBox3?W.min.z:0;else{let _t=Math.pow(2,-V);Pe=Math.floor(Rt.width*_t),ge=Math.floor(Rt.height*_t),y.isDataArrayTexture?Ae=Rt.depth:y.isData3DTexture?Ae=Math.floor(Rt.depth*_t):Ae=1,Ne=0,Qe=0,lt=0}z!==null?(Le=z.x,ct=z.y,qt=z.z):(Le=0,ct=0,qt=0);let Et=ue.convert(L.format),mn=ue.convert(L.type),De;L.isData3DTexture?(Ke.setTexture3D(L,0),De=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ke.setTexture2DArray(L,0),De=N.TEXTURE_2D_ARRAY):(Ke.setTexture2D(L,0),De=N.TEXTURE_2D),ve.activeTexture(N.TEXTURE0),ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ve.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Tn=ve.getParameter(N.UNPACK_ROW_LENGTH),xt=ve.getParameter(N.UNPACK_IMAGE_HEIGHT),Os=ve.getParameter(N.UNPACK_SKIP_PIXELS),gn=ve.getParameter(N.UNPACK_SKIP_ROWS),Xa=ve.getParameter(N.UNPACK_SKIP_IMAGES);ve.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,lt);let ls=y.isDataArrayTexture||y.isData3DTexture,Bs=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let _t=He.get(y),un=He.get(L),hi=He.get(_t.__renderTarget),zt=He.get(un.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,hi.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let rn=0;rn<Ae;rn++)ls&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(y).__webglTexture,V,lt+rn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(L).__webglTexture,xe,qt+rn)),N.blitFramebuffer(Ne,Qe,Ne+Pe,Qe+ge,Le,ct,Le+Pe,ct+ge,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||He.has(y)){let _t=He.get(y),un=He.get(L);ve.bindFramebuffer(N.READ_FRAMEBUFFER,I),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let hi=0;hi<Ae;hi++)ls?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,V,lt+hi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,V),Bs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,xe,qt+hi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,xe),V!==0?N.blitFramebuffer(Ne,Qe,Ne+Pe,Qe+ge,Le,ct,Le+Pe,ct+ge,N.COLOR_BUFFER_BIT,N.NEAREST):Bs?N.copyTexSubImage3D(De,xe,Le,ct,qt+hi,Ne,Qe,Pe,ge):N.copyTexSubImage2D(De,xe,Le,ct,Ne,Qe,Pe,ge);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Bs?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(De,xe,Le,ct,qt,Pe,ge,Ae,Et,mn,Rt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(De,xe,Le,ct,qt,Pe,ge,Ae,Et,Rt.data):N.texSubImage3D(De,xe,Le,ct,qt,Pe,ge,Ae,Et,mn,Rt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,Le,ct,Pe,ge,Et,mn,Rt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,Le,ct,Rt.width,Rt.height,Et,Rt.data):N.texSubImage2D(N.TEXTURE_2D,xe,Le,ct,Pe,ge,Et,mn,Rt);ve.pixelStorei(N.UNPACK_ROW_LENGTH,Tn),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Os),ve.pixelStorei(N.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,Xa),xe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(De),ve.unbindTexture()},this.initRenderTarget=function(y){He.get(y).__webglFramebuffer===void 0&&Ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ke.setTextureCube(y,0):y.isData3DTexture?Ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ke.setTexture2DArray(y,0):Ke.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){Q=0,H=0,ae=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var q0=[{url:"assets/cast-02015e83cc.webp",size:571030,image:"cast",type:"image/webp"},{url:"assets/stage-c6b0e9c6e8.webp",size:525322,image:"stage",type:"image/webp"},{url:"assets/dove-1bc23b9ea2.webp",size:760642,image:"dove",type:"image/webp"},{url:"assets/people-adb311dc33.webp",size:795348,image:"people",type:"image/webp"},{url:"assets/memory-db606edf60.webp",size:821798,image:"memory",type:"image/webp"},{url:"assets/sky-f116009586.webp",size:709890,image:"sky",type:"image/webp"},{url:"assets/cover-dc9937d627.webp",size:566958,image:"cover",type:"image/webp"},{url:"assets/impact-65d52edeeb.webp",size:988954,image:"impact",type:"image/webp"},{url:"assets/rail-77111306f6.webp",size:907012,image:"rail",type:"image/webp"},{url:"assets/detail-ad1900129e.webp",size:665882,image:"detail",type:"image/webp"},{url:"assets/wings-ebf81c66fa.webp",size:464702,image:"wings",type:"image/webp"},{url:"assets/rise-8790db37d0.webp",size:588428,image:"rise",type:"image/webp"},{url:"assets/cloudbanks-e65ee67e96.webp",size:522480,image:"cloudbanks",type:"image/webp"},{url:"assets/parcel-8e5736cfff.webp",size:760892,image:"parcel",type:"image/webp"},{url:"assets/balcony-a0c50a3ded.webp",size:783260,image:"balcony",type:"image/webp"},{url:"assets/track-eac6e5033d-0.bin",size:2097152,part:0},{url:"assets/track-eac6e5033d-1.bin",size:2097152,part:1},{url:"assets/track-eac6e5033d-2.bin",size:2097152,part:2},{url:"assets/track-eac6e5033d-3.bin",size:2097152,part:3},{url:"assets/track-eac6e5033d-4.bin",size:2097152,part:4},{url:"assets/track-eac6e5033d-5.bin",size:2097152,part:5},{url:"assets/track-eac6e5033d-6.bin",size:2097152,part:6},{url:"assets/track-eac6e5033d-7.bin",size:2097152,part:7},{url:"assets/track-eac6e5033d-8.bin",size:2097152,part:8},{url:"assets/track-eac6e5033d-9.bin",size:2097152,part:9},{url:"assets/track-eac6e5033d-10.bin",size:2097152,part:10},{url:"assets/track-eac6e5033d-11.bin",size:2097152,part:11},{url:"assets/track-eac6e5033d-12.bin",size:966389,part:12}],qc=[["\u7B2C\u4E03\u7AD9","\u8BD5\u98DE"],["\u7B2C\u4E03\u7AD9","\u8BD5\u98DE"],["\u7B2C\u4E03\u7AD9","\u8BD5\u98DE"],["\u63A9\u9762","\u573A\u5185\u6F14\u51FA"],["\u62ED\u6CEA","\u573A\u5185\u6F14\u51FA"],["\u62AC\u773C","\u573A\u5185\u6F14\u51FA"],["\u8D77\u8EAB","\u573A\u5185\u6F14\u51FA"],["\u4F38\u624B","\u573A\u5185\u6F14\u51FA"],["\u96E8\u811A\u5F80\u5DE6","A1\u659C"],["\u96E8\u811A\u5F80\u5DE6","A1\u659C"],["\u96E8\u811A\u5F80\u5DE6","A1\u659C"],["\u96E8\u811A\u5F80\u5DE6","A1\u659C"],["\u7AD9\u53F0\u79EF\u6C34","A2\u7A7A"],["\u7AD9\u53F0\u79EF\u6C34","A2"],["\u7AD9\u53F0\u79EF\u6C34","A2"],["\u7AD9\u53F0\u79EF\u6C34","A2"],["\u6574\u5EA7\u57CE\u843D\u4E0B\u6765","A3\u5355"],["\u6574\u5EA7\u57CE\u843D\u4E0B\u6765","A3\u5355"],["\u6574\u5EA7\u57CE\u843D\u4E0B\u6765","A3\u5355"],["\u6574\u5EA7\u57CE\u843D\u4E0B\u6765","A3\u5355"],["\u5012\u5F71\u8FDF\u5230","A2"],["\u5012\u5F71\u8FDF\u5230","A1"],["\u5012\u5F71\u8FDF\u5230","A2"],["\u5012\u5F71\u8FDF\u5230","A1"],["\u5C01\u7AD9","A3\u5939"],["\u5C01\u7AD9","A3\u5939"],["\u5C01\u7AD9","A3\u5939"],["\u5C01\u7AD9","A3\u5939"],["\u7B2C\u4E8C\u53EA\u624B","A1"],["\u7B2C\u4E8C\u53EA\u624B","A3"],["\u7B2C\u4E8C\u53EA\u624B","A1"],["\u7B2C\u4E8C\u53EA\u624B","A3\u5355"],["\u65E0\u4EBA\u63A5\u542C","\u65E7\u6863"],["\u65E0\u4EBA\u63A5\u542C","\u65E7\u6863"],["\u65E0\u4EBA\u63A5\u542C","\u65E7\u6863"],["\u8BF7\u518D\u8BF4\u4E00\u6B21","\u65E7\u6863"],["\u8BF7\u518D\u8BF4\u4E00\u6B21","\u65E7\u6863"],["\u5206\u7EBF","B1\u7A7A"],["\u5206\u7EBF","B1\u7A7A"],["\u4E24\u7AEF","\u5C31\u4F4D"],["\u4ED6\u6BD4\u96E8\u5FEB","B1+A1\u7A00"],["\u4ED6\u6BD4\u96E8\u5FEB","B1+A1\u7A00"],["\u4ED6\u6BD4\u96E8\u5FEB","B1+A1\u7A00"],["\u4ED6\u6BD4\u96E8\u5FEB","B1+A1\u7A00"],["\u56DE\u7A0B\u8F66","B2"],["\u56DE\u7A0B\u8F66","B2"],["\u56DE\u7A0B\u8F66","B2"],["\u56DE\u7A0B\u8F66","B2"],["\u53EA\u5269\u4E24\u4E2A\u4EBA","A2"],["\u53EA\u5269\u4E24\u4E2A\u4EBA","B1"],["\u53EA\u5269\u4E24\u4E2A\u4EBA","A2"],["\u53EA\u5269\u4E24\u4E2A\u4EBA","B1"],["\u628A\u706F\u7559\u7740","B1+A2"],["\u628A\u706F\u7559\u7740","B1+A2"],["\u628A\u706F\u7559\u7740","B1+A2"],["\u628A\u706F\u7559\u7740","B1+A2"],["\u4F4E\u5934","B3"],["\u4F4E\u5934","B3"],["\u4F4E\u5934","B3"],["\u4F4E\u5934","B3"],["\u6CA1\u6709\u4E0B\u4E00\u73ED","B3"],["\u6CA1\u6709\u4E0B\u4E00\u73ED","A3"],["\u6CA1\u6709\u4E0B\u4E00\u73ED","B3"],["\u6CA1\u6709\u4E0B\u4E00\u73ED","B3"],["\u7A7F\u57CE","B2+A1\u7A00"],["\u7A7F\u57CE","B2+A1\u7A00"],["\u7A7F\u57CE","B2+A1\u7A00"],["\u7A7F\u57CE","B2+A1\u7A00"],["\u9519\u8EAB","B1+A3\u5355"],["\u9519\u8EAB","B1+A3\u5355"],["\u9519\u8EAB","B1+A3\u5355"],["\u9519\u8EAB","B1+A3\u5355"],["\u79BB\u5979\u8FDC\u4E00\u70B9","B2"],["\u79BB\u5979\u8FDC\u4E00\u70B9","B3"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u6797\u9701 \xB7 \u7275\u4E1D","\u7275\u4E1D"],["\u9006\u7740\u4EBA\u6D41","B4\u534A"],["\u9006\u7740\u4EBA\u6D41","B4\u534A"],["\u9006\u7740\u4EBA\u6D41","B4"],["\u9006\u7740\u4EBA\u6D41","B4"],["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4","B4"],["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4","B4"],["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4","B4"],["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4","B4"],["\u5979\u5FD8\u4E86\u843D\u96E8","A1\u534A"],["\u5979\u5FD8\u4E86\u843D\u96E8","A1\u5FAE"],["\u63A5\u4F4F","\u5408\u4F53"],["\u63A5\u4F4F","\u5408\u4F53"],["\u5F52\u9E20","C1\u7A7A"],["\u5F52\u9E20","C1"],["\u5F52\u9E20","C1"],["\u5F52\u9E20","C1"],["\u5438\u6C14","C1\u79FB"],["\u5438\u6C14","C1\u79FB"],["\u5438\u6C14","C1\u79FB"],["\u5438\u6C14","C1\u79FB"],["\u547C\u6C14","C2"],["\u547C\u6C14","C2"],["\u547C\u6C14","C2"],["\u547C\u6C14","C2"],["\u56DE\u653E","C3"],["\u56DE\u653E","C3"],["\u56DE\u653E","C3"],["\u56DE\u653E","C3"],["\u5C4F\u4F4F","C4\u793A"],["\u5C4F\u4F4F","C4"],["\u5C4F\u4F4F","C4"],["\u5C4F\u4F4F","C4"],["\u5FC3\u5BA4","C4\u53CD"],["\u5FC3\u5BA4","C4\u53CD"],["\u5FC3\u5BA4","C4\u53CD"],["\u5FC3\u5BA4","\u4F11\u606F"],["\u98DE\u4E0D\u51FA\u53BB","C1"],["\u98DE\u4E0D\u51FA\u53BB","C2"],["\u98DE\u4E0D\u51FA\u53BB","C3"],["\u98DE\u4E0D\u51FA\u53BB","C4"],["\u6700\u540E\u4E00\u6B21\u547C\u5438","C1\u7EC8"],["\u6700\u540E\u4E00\u6B21\u547C\u5438","C2\u7EC8"],["\u6700\u540E\u4E00\u6B21\u547C\u5438","C3\u7EC8"],["\u6700\u540E\u4E00\u6B21\u547C\u5438","\u63A5\u5730"],["\u65AD\u7535","\u51FB\u5012\xB7\u65E0\u4F24"]],B3=[0,0,0,0,0,0,0,0,0,0,.35,.33,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.08,.08,.08,.08,.08,.08,.08,.09,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.07,.08,.08,.08,.08,.08,.08,.08,.08,.09,.08,.08,.08,.08,.08,.09,.09,.08,.09,.09,.09,.09,.09,.08,.09,.08,.09,.09,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.09,.09,.09,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.09,.09,.08,.08,.08,.13,.09,.04,.03,.03,.03,.04,.03,.03,.04,.04,.03,.03,.04,.03,.04,.03,.08,.07,.04,.04,.04,.04,.04,.04,.04,.04,.05,.02,.02,.01,.01,.01,0,0,.26,.26,.21,.21,.22,.22,.22,.23,.24,.24,.24,.24,.25,.25,.25,.25,.25,.25,.25,.26,.26,.26,.25,.25,.26,.26,.27,.26,.26,.25,.25,.25,.25,.25,.25,.25,.25,.25,.24,.24,.24,.23,.24,.24,.24,.23,.23,.22,.23,.23,.23,.22,.23,.22,.22,.23,.23,.23,.23,.23,.23,.24,.24,.23,.23,.24,.24,.25,.25,.25,.25,.25,.26,.26,.26,.26,.25,.26,.26,.26,.26,.26,.25,.26,.26,.27,.27,.27,.26,.26,.26,.26,.25,.25,.25,.25,.25,.25,.24,.24,.24,.23,.24,.13,.12,.11,.1,.11,.11,.11,.11,.11,.11,.12,.12,.11,.11,.11,.12,.17,.16,.11,.1,.09,.09,.09,.09,.09,.09,.1,.12,.08,.03,.03,.03,.02,.3,.38,.29,.3,.31,.32,.33,.34,.35,.37,.37,.38,.39,.38,.39,.4,.4,.4,.4,.42,.42,.41,.41,.41,.42,.41,.41,.41,.42,.42,.44,.44,.44,.44,.44,.44,.44,.45,.45,.45,.46,.47,.47,.46,.46,.46,.46,.46,.46,.45,.44,.45,.45,.45,.45,.45,.46,.46,.46,.46,.46,.45,.45,.45,.44,.45,.45,.45,.45,.45,.45,.44,.42,.42,.42,.41,.42,.42,.41,.41,.41,.41,.41,.42,.43,.44,.44,.43,.41,.41,.4,.4,.41,.41,.41,.4,.4,.4,.4,.4,.39,.39,.4,.4,.22,.22,.22,.21,.19,.18,.18,.17,.18,.18,.18,.19,.19,.19,.19,.19,.19,.17,.13,.13,.13,.13,.13,.14,.15,.15,.14,.16,.17,.17,.04,.01,.01,.01,.48,.36,.26,.27,.28,.28,.27,.27,.29,.29,.29,.28,.28,.28,.29,.29,.29,.29,.3,.3,.3,.3,.3,.3,.31,.31,.3,.31,.31,.32,.32,.31,.3,.3,.3,.3,.31,.32,.32,.32,.32,.32,.32,.32,.32,.32,.32,.31,.3,.3,.31,.32,.32,.32,.32,.32,.31,.31,.31,.3,.29,.28,.27,.27,.27,.27,.27,.28,.28,.27,.27,.27,.27,.26,.26,.26,.26,.26,.26,.26,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.24,.25,.26,.26,.26,.26,.25,.24,.23,.24,.27,.14,.13,.12,.12,.11,.11,.11,.12,.12,.13,.13,.13,.14,.14,.14,.14,.18,.11,.1,.11,.11,.11,.1,.1,.11,.12,.11,.04,.04,.06,.05,.03,.04,.19,.2,.06,.06,.06,.06,.06,.06,.07,.08,.06,.06,.06,.06,.06,.06,.07,.08,.08,.07,.07,.07,.07,.07,.07,.07,.09,.08,.08,.07,.07,.07,.07,.07,.09,.08,.08,.08,.08,.08,.07,.08,.07,.07,.07,.07,.07,.08,.07,.08,.08,.1,.11,.09,.08,.08,.08,.08,.08,.08,.08,.08,.08,.07,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.09,.07,.07,.07,.07,.07,.07,.07,.07,.07,.07,.06,.06,.06,.06,.06,.06,.09,.07,.06,.06,.06,.06,.06,.06,.06,.11,.04,.04,.03,.03,.04,.04,.04,.07,.07,.03,.03,.03,.04,.04,.05,.11,.1,.1,.03,.02,.03,.03,.02,.02,.02,.06,.03,.05,.03,.01,.01,.04,.03,.22,.27,.19,.19,.2,.2,.2,.22,.22,.24,.23,.23,.23,.23,.23,.24,.24,.25,.25,.24,.24,.24,.24,.24,.24,.24,.23,.23,.23,.24,.24,.25,.24,.24,.25,.24,.24,.24,.24,.23,.23,.23,.23,.22,.22,.22,.23,.23,.23,.22,.22,.26,.26,.23,.23,.23,.23,.23,.22,.22,.24,.22,.23,.23,.22,.23,.24,.25,.25,.24,.24,.24,.25,.24,.24,.25,.26,.29,.25,.25,.24,.24,.25,.26,.26,.26,.26,.26,.25,.25,.24,.23,.23,.23,.23,.27,.29,.3,.3,.29,.29,.27,.25,.22,.12,.1,.1,.1,.09,.08,.09,.14,.15,.08,.1,.11,.12,.12,.1,.1,.1,.08,.08,.07,.07,.07,.08,.08,.08,.09,.08,.07,.05,.02,.02,.02,.02,.16,.31,.26,.29,.3,.33,.33,.34,.36,.39,.38,.39,.4,.4,.4,.41,.42,.44,.45,.43,.42,.43,.42,.43,.44,.44,.43,.42,.42,.43,.43,.43,.45,.45,.45,.44,.43,.43,.44,.45,.45,.44,.44,.44,.44,.43,.43,.43,.43,.43,.43,.43,.45,.42,.41,.41,.42,.42,.43,.42,.42,.41,.41,.42,.41,.41,.41,.41,.4,.4,.4,.41,.41,.41,.42,.42,.42,.41,.41,.4,.39,.4,.4,.4,.4,.39,.4,.41,.41,.42,.42,.43,.43,.44,.45,.45,.44,.43,.43,.41,.4,.4,.39,.32,.21,.21,.21,.21,.22,.21,.2,.2,.21,.19,.19,.18,.18,.18,.18,.25,.26,.12,.13,.13,.13,.13,.13,.15,.17,.18,.12,.11,.11,.03,.05,.03,.01,.37,.39,.27,.26,.27,.26,.26,.27,.29,.29,.27,.27,.28,.28,.28,.27,.28,.28,.3,.28,.28,.29,.28,.28,.28,.28,.31,.29,.29,.29,.29,.29,.29,.29,.29,.29,.29,.28,.29,.29,.28,.28,.29,.29,.28,.28,.29,.29,.29,.28,.28,.28,.28,.27,.28,.28,.28,.28,.28,.27,.28,.28,.27,.28,.28,.28,.28,.28,.28,.28,.27,.27,.28,.28,.27,.27,.27,.29,.29,.27,.27,.27,.27,.27,.27,.27,.27,.26,.26,.27,.27,.27,.26,.26,.25,.25,.27,.27,.27,.27,.27,.26,.25,.25,.13,.11,.11,.11,.11,.11,.12,.13,.15,.12,.13,.13,.13,.14,.13,.13,.18,.11,.09,.09,.09,.1,.1,.1,.1,.13,.12,.05,.03,.05,.02,.02,.14,1.38,.69,.58,.52,.52,.52,.49,.51,.49,.45,.48,.46,.49,.46,.47,.45,.44,.41,.42,.42,.39,.4,.39,.39,.35,.37,.36,.35,.33,.34,.31,.32,.3,.31,.32,.26,.27,.24,.26,.24,.24,.22,.21,.21,.2,.2,.19,.19,.18,.18,.17,.17,.16,.15,.15,.14,.15,.15,.14,.13,.13,.14,.13,.13,.13,.13,.13,.13,.13,.13,.12,.12,.12,.14,.12,.12,.12,.11,.12,.11,.1,.1,.1,.09,.09,.09,.09,.08,.09,.08,.09,.08,.09,.08,.08,.09,.08,.09,.09,.08,.09,.08,.09,.16,.1,.07,.07,.08,.07,.06,.07,.07,.12,.06,.07,.07,.07,.07,.07,.07,.09,.11,.07,.07,.05,.08,.06,.04,.57,1.38,.91,.28,.16,.13,.08,.05,.06,.85,1.25,.75,.6,.54,.58,.59,.59,.58,.56,.52,.51,.47,.39,.36,.32,.32,.34,.33,.39,.41,.45,.5,.52,.54,.55,.56,.57,.57,.58,.56,.51,.51,.49,.48,.46,.38,.36,.33,.33,.32,.31,.32,.31,.32,.35,.38,.43,.45,.46,.5,.52,.54,.55,.55,.57,.57,.58,.59,.58,.57,.53,.51,.48,.46,.44,.41,.36,.33,.3,.28,.28,.28,.29,.31,.33,.37,.39,.42,.43,.43,.45,.47,.47,.47,.46,.46,.45,.44,.43,.41,.38,.36,.33,.3,.27,.21,.17,.17,.22,.29,.34,.39,.39,.22,.17,.16,.16,.14,.14,.13,.12,1.38,.83,.25,.14,.14,.1,.09,.09,.16,.12,.12,.12,.15,.11,.1,.1,.1,1.37,.92,.4,.19,.14,.06,.04,.06,.95,1.35,.76,.64,.66,.75,.79,.79,.8,.79,.72,.71,.66,.62,.54,.48,.4,.31,.2,.21,.27,.35,.43,.54,.62,.7,.73,.81,.88,.88,.91,.91,.9,.88,.85,.78,.69,.66,.62,.58,.55,.49,.45,.4,.37,.34,.36,.4,.45,.55,.62,.64,.71,.73,.78,.81,.82,.8,.8,.77,.76,.75,.75,.74,.71,.68,.65,.61,.58,.52,.47,.44,.41,.37,.36,.36,.39,.39,.41,.45,.49,.53,.55,.58,.62,.64,.64,.62,.65,.66,.66,.65,.64,.62,.61,.6,.58,.54,.5,.45,.42,.4,.37,.34,.31,.3,.26,.26,.27,.27,.27,.28,.27,.28,.3,.32,.33,.34,.35,.37,.36,.28,.26,.25,.24,.22,.14,.12,.29,1.36,.99,.26,.22,.16,.09,.07,.06,.46,1.32,.48,.57,.62,.62,.63,.61,.63,.6,.6,.57,.6,.58,.57,.59,.58,.59,.6,.61,.62,.63,.62,.63,.64,.67,.67,.64,.63,.61,.61,.62,.62,.62,.62,.59,.46,.45,.43,.45,.42,.41,.4,.38,.36,.33,.31,.26,.22,.19,.14,.13,.15,.16,.14,.17,.19,.21,.24,.27,.3,.32,.34,.36,.38,.4,.44,.44,.44,.44,.45,.46,.47,.47,.46,.45,.43,.42,.41,.4,.39,.38,.37,.35,.33,.31,.29,.26,.26,.27,.27,.27,.27,.31,.43,.83,.65,.71,.66,.34,.28,.26,.25,.35,.43,.29,.16,.1,.09,.09,.09,.18,1.3,1.37,.3,.14,.14,.11,.16,.19,.16,.28,.51,.59,.47,.49,.28,.32,.26,.66,.6,.63,.38,.34,.42,.49,.49,.52,1.31,.44,.49,.49,.5,.5,.55,.47,.54,.54,.46,.45,.44,.43,.44,.43,.44,.4,.41,.43,.41,.39,.4,.4,.38,.39,.37,.37,.37,.35,.34,.35,.35,.31,.31,.3,.31,.32,.27,.3,.29,.27,.27,.26,.25,.26,.25,.24,.25,.25,.25,.26,.25,.25,.24,.24,.24,.23,.24,.24,.24,.23,.24,.23,.22,.23,.22,.23,.21,.23,.22,.22,.21,.22,.22,.21,.22,.23,.21,.2,.21,.2,.2,.2,.19,.18,.17,.16,.16,.16,.16,.15,.15,.15,.15,.15,.15,.16,.16,.15,.15,.16,.2,.23,.11,.1,.11,.1,.09,.09,.1,.11,.12,.08,.08,.07,.08,.07,.1,.1,.15,.09,.09,.09,.08,.08,.08,.35,1.25,1.4,.41,.43,.44,.43,.45,.41,.34,1.33,1.26,.29,.26,.36,.34,.42,.47,.52,.65,.6,.61,.64,.62,.61,.55,.49,.43,.36,.28,.28,.29,.36,.41,.47,.54,.54,.58,.58,.57,.55,.53,.49,.44,.38,.26,.25,.19,.21,.16,.19,.23,.28,.35,.4,.46,.49,.5,.5,.5,.48,.46,.38,.33,.27,.19,.13,.15,.22,.29,.36,.42,.45,.48,.49,.49,.48,.47,.41,.34,.26,.18,.22,.31,.38,.41,.43,.43,.44,.43,.41,.37,.32,.29,.26,.23,.2,.18,.18,.19,.23,.24,.28,.27,.74,.76,.55,.59,.55,.54,.55,.56,.62,.61,.42,.56,.58,.58,.61,.62,.52,1.37,1.24,.46,.42,.43,.43,.43,.43,.45,.47,.43,.46,.49,.53,.53,.49,.54,1.15,1.33,.56,.55,.53,.51,.52,.55,.49,1.29,1.08,.4,.5,.45,.46,.49,.58,.69,.99,.85,.85,.84,.84,.84,.77,.71,.61,.45,.42,.46,.56,.67,.74,.83,.88,.88,.84,.81,.76,.69,.56,.41,.3,.18,.18,.29,.43,.52,.6,.67,.76,.79,.79,.74,.72,.7,.63,.57,.52,.47,.43,.4,.37,.39,.42,.45,.48,.54,.59,.6,.64,.65,.7,.7,.74,.75,.77,.78,.77,.76,.75,.76,.72,.7,.66,.65,.61,.55,.52,.49,.46,.4,.39,.38,.38,.39,.41,.44,.49,.5,.54,.56,.6,.61,.62,.63,.64,.63,.62,.62,.61,.61,.56,.34,.35,.36,.35,.32,.31,.31,.3,.3,.27,.26,.25,.25,.26,.28,.33,.35,.31,.3,.3,.29,.31,.27,.11,.86,1.41,.71,.28,.17,.15,.08,.05,.03,.61,1.26,.49,.47,.47,.47,.52,.47,.36,.58,.53,.52,.41,.37,.36,.34,.37,.38,.41,.46,.49,.53,.55,.55,.57,.57,.59,.59,.59,.57,.53,.5,.46,.4,.35,.29,.21,.2,.2,.2,.22,.26,.29,.33,.38,.42,.48,.5,.51,.53,.53,.55,.55,.49,.49,.48,.46,.44,.41,.39,.36,.35,.31,.29,.27,.26,.24,.24,.24,.25,.27,.27,.29,.31,.33,.36,.37,.37,.4,.39,.41,.41,.42,.43,.43,.43,.42,.41,.4,.39,.38,.37,.35,.33,.32,.28,.26,.24,.22,.2,.19,.19,.18,.18,.1,.1,.1,.11,.11,.13,.13,.57,1.37,.34,.24,.21,.22,.22,.21,.18,.64,.93,.75,.51,.29,.32,.31,.25,.23,.22,.09,.1,.07,.07,.07,.07,.06,1.2,1.28,.24,.16,.17,.13,.09,.09,.08,.11,.1,.1,.09,.09,.09,.1,.1,.09,.08,.09,.1,.09,.09,.08,.08,.08,.08,.09,.09,.09,.09,.08,.09,.08,.08,.08,.08,.09,.09,.09,.08,.08,.09,.08,.08,.08,.08,.08,.09,.08,.09,.08,.09,.09,.08,.08,.08,.08,.09,.08,.08,.07,.09,.09,.07,.07,.07,.09,.08,.08,.08,.08,.07,.07,.08,.09,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.08,.09,.09,.08,.08,.07,.08,.08,.08,.08,.07,.06,.04,.03,.05,.06,.09,.07,.04,.04,.03,.03,.03,.04,.04,.03,.04,.03,.03,.04,.03,.03,.03,.05,.09,.06,.05,.04,.04,.04,.04,.04,.04,.04,.04,.03,.02,.01,.02,.13,.13,.44,.32,.28,.3,.3,.29,.29,.29,.3,.29,.29,.29,.3,.29,.29,.3,.3,.29,.29,.28,.28,.28,.29,.29,.29,.28,.27,.27,.27,.27,.26,.26,.26,.27,.27,.27,.27,.26,.27,.27,.28,.27,.26,.27,.27,.27,.28,.28,.27,.28,.28,.28,.28,.29,.28,.28,.29,.28,.29,.29,.28,.28,.28,.29,.3,.31,.3,.3,.3,.3,.32,.3,.33,.31,.32,.32,.31,.32,.32,.32,.31,.3,.36,.36,.32,.32,.3,.29,.3,.3,.28,.29,.28,.34,.36,.3,.29,.28,.29,.33,.34,.33,.31,.27,.13,.14,.12,.11,.12,.13,.14,.15,.14,.12,.13,.18,.13,.14,.14,.17,.16,.11,.1,.1,.13,.12,.15,.14,.1,.13,.13,.09,.06,.08,.07,.13,.04,.39,.37,.33,.43,.42,.36,.35,.38,.45,.37,.39,.39,.4,.41,.41,.42,.43,.44,.45,.43,.43,.43,.44,.42,.42,.4,.41,.4,.43,.45,.45,.45,.43,.42,.4,.47,.42,.42,.45,.47,.65,.56,.62,.57,.49,.47,.55,.46,.45,.46,.43,.43,.42,.57,.54,.52,.45,.48,.48,.44,.46,.43,.45,.44,.48,.47,.44,.43,.44,.42,.46,.62,.63,.61,.5,.49,.43,.45,.45,.42,.46,.48,.48,.56,.59,.81,.79,.6,.48,.43,.41,.43,.44,.65,.65,.66,.54,.44,.45,.43,.46,.42,.38,.31,.22,.2,.21,.17,.2,.22,.18,.17,.15,.19,.19,.21,.2,.19,.18,.17,.16,.12,.1,.09,.1,.14,.14,.14,.13,.12,.11,.15,.15,.19,.21,.16,.09,.33,.31,.27,.3,.34,.28,.3,.3,.29,.29,.3,.3,.3,.31,.31,.32,.31,.3,.3,.31,.29,.29,.3,.3,.32,.3,.29,.29,.28,.29,.29,.3,.3,.28,.28,.28,.27,.3,.31,.29,.29,.3,.29,.32,.3,.3,.35,.33,.3,.32,.29,.3,.29,.28,.28,.28,.28,.28,.28,.3,.29,.3,.29,.3,.31,.31,.29,.28,.29,.28,.27,.27,.27,.27,.27,.27,.25,.27,.28,.28,.27,.28,.28,.28,.3,.27,.27,.28,.27,.28,.28,.27,.25,.27,.27,.26,.27,.26,.25,.25,.25,.25,.29,.37,.15,.12,.11,.12,.12,.12,.13,.13,.13,.13,.14,.14,.13,.14,.15,.14,.18,.14,.1,.09,.1,.1,.1,.1,.11,.12,.11,.06,.04,.07,.03,.02,.06,1.29,1.29,.61,.52,.53,.54,.53,.5,.48,.45,.66,.61,.57,.42,.6,.62,.63,.59,.58,.58,.53,.46,.48,.61,.61,.51,.48,.57,.67,.68,.66,.62,.62,.62,.48,.47,.56,.5,.43,.49,.45,.38,.57,1.3,.4,.35,.24,.3,.45,.37,.39,.35,.51,.57,.57,.53,.58,.66,.58,.53,.42,.55,.65,.57,.32,.45,.42,.44,1.19,1.35,.49,.46,.45,.38,.44,.43,.48,1.31,.97,.45,.36,.47,.52,.61,.57,.59,.53,.53,.49,.48,.29,.41,.53,.47,.47,.56,.51,.49,.5,.51,.48,.46,.35,.48,.55,.56,.6,.56,.42,.42,.36,.98,1.34,.46,.39,.23,.48,.67,.64,.65,.61,.52,.66,.66,.52,.5,.43,.44,.43,.51,.48,.44,.46,.49,.53,.47,.48,1.29,1.28,.46,.47,.53,.51,.64,.65,.6,.68,.46,.45,.44,.63,.59,.69,.69,.63,.63,.61,.61,.62,.55,.42,.39,.37,.55,.47,.38,.27,.22,.25,.25,.28,.36,.51,.64,.63,.56,.54,.57,.54,.58,1.33,1.18,.55,.6,.53,.48,.6,.39,.27,.47,.63,.53,.41,.54,.37,.49,.37,.51,.43,.44,.42,.61,.55,.58,.57,.42,1.31,.59,.57,.6,.47,.51,.51,.5,1.19,1.29,.54,.39,.59,.53,.6,.52,.55,.5,.47,.46,.42,.48,.3,.38,.39,.5,.52,.57,.59,.6,.59,.62,.6,.45,.63,.6,.44,.35,.57,.46,.49,.46,.88,1.36,.5,.52,.44,.52,.43,.48,.44,.62,.5,.54,.55,.46,.56,.68,.59,.49,.56,.63,.63,.58,.53,.43,.45,.53,.72,1.3,.44,.47,.4,.45,.46,.44,.4,.5,.41,.39,.4,.65,.67,.57,.57,.58,.47,.49,.51,.51,.45,.37,.39,.37,.7,.69,.51,.45,.46,.44,.42,.41,.47,.61,.53,.45,.34,.53,.51,.51,.54,1.02,1.36,.59,.39,.32,.46,.45,.42,.26,.52,.46,.46,.43,.64,.47,.42,.43,.47,.58,.58,.55,.53,.56,.47,.47,.55,1.37,.94,.54,.45,.52,.57,.52,.51,.59,1.34,.77,.46,.54,.58,.38,.39,.39,.38,.31,.32,.28,.57,.41,.44,.46,.52,.65,.6,.56,.55,.52,.49,.51,.33,.71,.51,.54,.45,.48,.45,.52,.54,.94,1.35,.45,.39,.59,.64,.57,.53,.42,.58,.4,.37,.43,.51,.37,.4,.4,.49,.61,.44,.43,.46,.63,.52,.54,.5,1.03,1.32,.45,.44,.3,.41,.37,.4,.54,1.34,1.05,.56,.5,.68,.7,.59,.56,.55,.48,.43,.34,.31,.57,.44,.55,.6,.55,.79,.65,.61,.6,.56,.54,.54,.52,.63,.74,.67,.68,.5,.6,.48,.38,.74,1.36,.51,.24,.42,.53,.52,.48,.37,.39,.34,.37,.41,.59,.46,.49,.45,.52,.44,.4,.35,.71,.76,.69,.71,.59,1.31,.65,.5,.3,.47,.49,.47,.47,.85,1.33,.74,.69,.71,.53,.71,.66,.67,.55,.53,.56,.59,.6,.73,.63,.6,.63,.72,.57,.6,.56,.57,.46,.48,.46,.57,.56,.43,.33,.58,.51,.45,.53,.6,1.28,1.34,.53,.48,.39,.62,.68,.69,.71,.51,.51,.56,.68,1.29,1.28,.35,.38,.43,.61,.5,.43,.42,.47,.5,.51,.46,1.24,.56,.45,.39,.5,.42,.4,.39,.39,.55,.52,.55,.53,.6,.71,.66,.58,.58,.56,.56,.47,.38,.57,.64,.56,.45,.72,.77,.7,.65,.58,.56,.53,.47,.37,.53,.56,.51,.44,.55,.46,.47,.48,1.3,.45,.44,.44,.44,.53,.51,.4,.4,.48,.48,.42,.38,.54,.52,.52,.49,.46,.49,.48,.41,.4,.51,.48,.49,1.08,1.31,.54,.58,.48,.47,.52,.55,.46,1.35,.47,.5,.51,.49,.51,.62,.63,.57,.58,.57,.56,.43,.36,.52,.49,.5,.6,.74,.68,.65,.57,.48,.48,.42,.42,.56,.65,.63,.6,.5,.56,.54,.56,1.28,1.31,.38,.4,.37,.42,.55,.5,.53,.48,.52,.48,.43,.36,.52,.57,.63,.55,.57,.54,.54,.56,.45,.39,.4,.32,1.35,.78,.5,.43,.46,.5,.46,.45,1.32,1.33,.43,.49,.46,.54,.66,.65,.68,.64,.63,.64,.66,.58,.52,.38,.31,.32,.65,.42,.39,.4,.39,.36,.32,.28,.42,.41,.32,.32,.7,.56,.55,.54,.53,1.37,.46,.51,.52,.47,.56,.45,.44,.5,.69,.68,.58,.48,.38,.23,.22,.26,.46,.55,.47,.45,.67,.61,.58,.36,.96,1.29,.55,.29,.44,.49,.48,.47,.42,1.29,.73,.42,.37,.56,.48,.57,.54,.54,.55,.49,.53,.47,.47,.69,.57,.52,.7,.71,.51,.54,.48,.46,.45,.4,.53,.5,.43,.42,.29,.55,.46,.45,.45,.97,1.25,.41,.39,.51,.53,.35,.39,.3,.52,.52,.59,.46,.56,.57,.68,.6,.44,.58,.57,.54,.47,.5,.46,.41,.52,1.33,.56,.4,.42,.42,.39,.43,.42,.92,1.35,.44,.47,.49,.7,.6,.52,.52,.45,.49,.45,.46,.42,.63,.37,.37,.21,.69,.58,.57,.54,.52,.51,.54,.5,.61,.52,.46,.42,.65,.68,.52,.5,.52,1.35,.74,.51,.57,.48,.44,.48,.43,.44,.56,.46,.49,.43,.61,.53,.51,.43,.57,.48,.41,.32,.54,.47,.51,.55,.76,1.32,.56,.37,.46,.56,.53,.51,.48,1.33,.95,.37,.29,.59,.48,.48,.47,.46,.37,.38,.41,.37,.54,.54,.54,.39,.7,.5,.56,.6,.59,.57,.66,.48,.71,.69,.52,.5,.31,.6,.56,.55,.49,1.14,1.3,.57,.33,.55,.53,.54,.49,.49,.48,.48,.5,.46,.51,.38,.35,.34,.59,.44,.48,.38,.62,.51,.56,.59,.38,1.35,.86,.5,.51,.65,.68,.66,.64,1.23,1.38,.46,.44,.47,.78,.65,.65,.72,.68,.61,.6,.62,.51,.41,.38,.36,.34,.74,.69,.61,.66,.67,.67,.7,.73,.57,.65,.39,.33,.4,.87,.76,.76,.84,1.33,.6,.52,.51,.71,.67,.64,.53,.61,.61,.53,.51,.53,.49,.42,.33,.3,.51,.61,.46,.39,.48,.6,.64,.52,.91,1.37,.38,.39,.39,.41,.45,.43,.47,1.29,1.34,.58,.53,.43,.72,.64,.65,.65,.57,.5,.49,.53,.48,.63,.5,.4,.38,.48,.4,.41,.4,.4,.34,.37,.35,.69,.77,.62,.6,.34,.39,.35,.32,1.27,1.32,.51,.4,.46,.52,.62,.61,.72,.59,.52,.54,.62,.62,.58,.35,.43,.54,.65,.65,.6,.51,.47,.44,.53,.53,1.31,1.08,.42,.26,.44,.37,.36,.35,.39,1.28,.48,.54,.55,.54,.54,.61,.6,.59,.56,.59,.63,.54,.47,.56,.51,.51,.36,.35,.34,.32,.34,.34,.31,.31,.39,.45,.53,.51,.41,.56,.52,.52,.5,1.34,.82,.5,.26,.43,.51,.47,.47,.44,.52,.5,.45,.46,.48,.44,.51,.46,.59,.67,.5,.47,.37,.66,.67,.59,.6,1.27,.79,.65,.65,.55,.57,.57,.51,1.21,1.28,.42,.57,.55,.38,.29,.29,.34,.28,.29,.31,.26,.82,.84,.66,.53,.53,.62,.63,.55,.58,.57,.51,.5,.45,.5,.51,.51,.47,.42,.6,.62,.52,.72,1.29,.42,.44,.4,.26,.4,.45,.4,.51,.59,.42,.49,.4,.37,.52,.42,.37,.5,.49,.47,.42,.65,.63,.64,.61,.85,1.27,.55,.26,.35,.33,.37,.4,.38,1.31,.51,.62,.57,.47,.38,.45,.44,.43,.36,.37,.39,.37,.46,.37,.45,.35,.62,.39,.34,.34,.34,.32,.28,.27,.17,.49,.59,.57,.41,.57,.41,.37,.35,1.36,.48,.33,.34,.53,.54,.52,.48,.37,.32,.44,.46,.38,.36,.37,.31,.33,.54,.54,.59,.64,.56,.45,.34,.33,.34,1.3,.49,.26,.26,.26,.19,.21,.22,1.04,1.31,.53,.4,.46,.49,.37,.39,.37,.35,.32,.27,.31,.49,.51,.68,.41,.52,.49,.58,.53,.55,.49,.46,.47,.43,.5,.48,.38,.33,.36,.34,.47,.24,.26,1.29,.47,.26,.26,.34,.37,.33,.29,.28,.26,.26,.18,.56,.34,.36,.37,.31,.42,.41,.35,.39,.65,.64,.64,.59,.89,1.3,.4,.39,.45,.42,.4,.46,.39,1.35,1.37,.41,.39,.41,.32,.28,.29,.3,.27,.28,.26,.28,.64,.44,.5,.47,.64,.54,.5,.54,.55,.52,.53,.54,.53,.69,.52,.65,.49,.6,.6,.48,.46,1.36,1.25,.46,.31,.37,.56,.45,.45,.36,.48,.35,.47,.4,.55,.49,.46,.41,.51,.51,.49,.39,.61,.55,.5,.43,.34,1.33,.77,.6,.47,.46,.47,.51,.51,.84,1.3,.48,.41,.29,.59,.48,.41,.37,.37,.37,.36,.32,.21,.63,.56,.57,.44,.58,.46,.47,.44,.41,.4,.38,.37,.58,.57,.43,.36,.25,.61,.48,.44,.45,1.27,.36,.34,.34,.46,.44,.39,.34,.44,.43,.32,.31,.27,.45,.43,.4,.38,.5,.49,.47,.43,.72,.7,.53,.53,1.21,1.31,.52,.46,.54,.57,.56,.54,.54,1.34,.98,.6,.65,.36,.52,.26,.3,.29,.27,.31,.32,.35,.58,.82,.7,.69,.47,.52,.27,.27,.33,.34,.42,.46,.42,.55,.44,.38,.4,.7,.45,.49,.57,.57,1.36,.55,.48,.43,.42,.4,.39,.26,.48,.59,.61,.57,.52,.68,.55,.49,.49,.53,.59,.35,.57,.63,.67,.66,.59,1.27,1.35,.39,.25,.31,.27,.24,.21,.34,1.32,.58,.57,.38,.63,.57,.57,.53,.44,.41,.38,.38,.52,.5,.51,.45,.41,.66,.6,.57,.56,.53,.45,.48,.45,.5,.7,.74,.6,.5,.56,.48,.4,.35,1.34,1.2,.47,.54,.68,.69,.67,.73,.65,.48,.47,.51,.47,.45,.6,.61,.56,.54,.38,.41,.34,.49,.54,.55,.54,.53,1.33,1.09,.4,.45,.48,.44,.48,.47,1,1.22,.36,.28,.42,.45,.53,.43,.43,.43,.43,.42,.42,.38,.61,.67,.56,.45,.49,.45,.33,.36,.34,.32,.35,.34,.39,.57,.48,.41,.46,.53,.45,.43,.47,1.3,.48,.36,.38,.42,.49,.4,.43,.43,.43,.38,.34,.45,.64,.52,.53,.51,.62,.65,.64,.5,.57,.71,.59,.62,1.22,1.29,.58,.55,.64,.62,.61,.6,.51,1.31,.58,.27,.35,.39,.49,.28,.27,.3,.28,.26,.23,.31,.43,.38,.5,.39,.52,.55,.35,.34,.33,.32,.31,.31,.81,1.29,.54,.55,.33,.46,.53,.47,.49,1.28,1.35,.41,.43,.35,.51,.6,.45,.45,.48,.54,.47,.52,.45,.43,.37,.34,.43,.63,.56,.44,.48,.58,.44,.42,.37,1.31,.91,.42,.35,.37,.38,.35,.39,.52,1.26,.53,.43,.37,.48,.56,.46,.44,.42,.37,.36,.38,.28,.48,.49,.45,.25,.56,.37,.32,.31,.29,.29,.24,.22,1.31,.85,.47,.45,.36,.41,.4,.31,.67,1.31,.38,.25,.32,.56,.45,.44,.35,.46,.31,.3,.3,.49,.44,.49,.48,.42,.49,.65,.48,.46,.46,.28,.22,.25,1.32,1.32,.59,.47,.43,.44,.42,.43,.32,1.12,1.32,.5,.54,.38,.25,.35,.3,.3,.28,.27,.28,.27,.51,.55,.54,.49,.63,.58,.63,.61,.59,.58,.55,.54,.51,1.33,.55,.44,.34,.44,.29,.29,.32,1.22,1.32,.42,.45,.42,.46,.36,.33,.29,.35,.2,.19,.24,.57,.4,.38,.38,.46,.39,.38,.41,.69,.57,.64,.62,.51,1.32,.63,.45,.43,.44,.41,.44,.43,.51,1.32,.43,.43,.29,.35,.28,.29,.25,.18,.26,.24,.24,.3,.57,.43,.41,.34,.63,.47,.47,.46,.48,.48,.46,.47,1.21,1.33,.51,.37,.32,.49,.43,.44,.44,1.33,1.13,.39,.3,.49,.48,.4,.38,.43,.45,.45,.43,.28,.57,.42,.37,.22,.38,.36,.38,.54,.63,.52,.49,.46,.62,1.28,.38,.37,.34,.37,.35,.32,.22,1.02,1.3,.44,.18,.44,.48,.51,.42,.39,.36,.37,.34,.34,.51,.52,.38,.38,.37,.42,.38,.35,.36,.36,.37,.38,.57,1.29,.41,.45,.33,.53,.48,.48,.42,1.3,1.34,.54,.32,.22,.52,.41,.4,.32,.33,.38,.34,.31,.48,.46,.5,.44,.34,.51,.49,.44,.38,.68,.45,.45,.43,1.3,.74,.39,.46,.46,.42,.36,.34,.39,1.3,.57,.34,.27,.34,.56,.36,.37,.39,.41,.44,.44,.43,.76,.74,.74,.63,.68,.46,.35,.39,.4,.42,.45,.42,1.18,1.31,.65,.54,.44,.56,.53,.53,.5,1.3,1.22,.37,.31,.6,.61,.52,.53,.48,.29,.26,.22,.43,.67,.6,.62,.55,.82,.67,.66,.63,.62,.59,.55,.5,.71,1.3,.72,.57,.62,.63,.67,.68,.75,1.26,1.35,.3,.32,.54,.45,.46,.46,.48,.45,.45,.43,.44,.64,.49,.52,.51,.42,.38,.3,.28,.31,.33,.36,.39,.36,1.35,.87,.6,.63,.37,.33,.22,.25,.73,1.26,.45,.66,.51,.53,.5,.64,.55,.59,.41,.43,.45,.67,.62,.76,.71,.66,.9,.68,.25,.26,.48,.46,.32,.41,.72,1.2,.33,.27,.32,.31,.28,.27,.26,1.2,.92,.35,.51,.37,.44,.48,.47,.49,.49,.45,.44,.41,.4,.53,.55,.46,.33,.4,.35,.31,.33,.32,.31,.33,1.12,1.2,.31,.29,.26,.62,.61,.49,.4,1.21,.95,.47,.41,.38,.6,.58,.5,.57,.47,.41,.42,.36,.42,.55,.51,.47,.51,.62,.53,.55,.34,.36,.36,.36,.41,1.18,.55,.61,.57,.58,.53,.49,.44,.54,1.21,.39,.5,.47,.33,.3,.24,.25,.29,.29,.21,.16,.48,.68,.51,.46,.52,.55,.56,.58,.55,.52,.49,.49,.42,1.28,1.08,.43,.35,.47,.49,.42,.48,.5,1.26,.52,.5,.42,.41,.51,.51,.46,.42,.56,.55,.5,.44,.42,.38,.32,.29,.45,.65,.46,.39,.45,.6,.52,.51,1.16,1.21,.36,.37,.34,.31,.3,.29,.28,1.16,.85,.3,.32,.46,.45,.36,.35,.33,.29,.29,.29,.3,.34,.27,.31,.28,.44,.36,.18,.18,.2,.22,.23,.25,.27,1.24,.47,.45,.41,.35,.26,.23,.21,.93,1.16,.39,.19,.24,.33,.42,.38,.32,.3,.36,.34,.32,.34,.32,.29,.31,.38,.36,.44,.46,.43,.37,.24,.18,.22,1.18,.8,.32,.34,.25,.21,.23,.22,.38,1.15,.48,.4,.3,.35,.24,.27,.26,.25,.25,.23,.2,.38,.51,.49,.44,.41,.51,.54,.4,.4,.37,.38,.38,.32,1.25,1.12,.41,.4,.48,.42,.3,.32,.3,1.24,1.33,.37,.27,.31,.41,.42,.38,.51,.39,.31,.31,.38,.33,.31,.32,.24,.28,.27,.27,.24,.53,.52,.43,.43,.65,1.22,.51,.36,.3,.35,.38,.35,.33,1.17,.93,.4,.36,.24,.23,.25,.28,.29,.3,.25,.27,.25,.5,.41,.39,.41,.56,.49,.44,.43,.43,.4,.41,.4,.42,1.24,.68,.31,.37,.33,.34,.36,.36,.45,1.2,.46,.34,.32,.44,.35,.38,.29,.29,.28,.38,.32,.47,.46,.4,.35,.39,.46,.41,.33,.49,.5,.38,.38,.23,1.2,1.09,.45,.52,.4,.44,.43,.44,.54,1.22,.75,.34,.16,.43,.38,.3,.3,.31,.27,.29,.28,.18,.44,.42,.47,.38,.46,.31,.34,.33,.33,.35,.35,.31,.36,1.21,.42,.26,.19,.46,.35,.34,.3,.93,1.18,.32,.3,.3,.34,.33,.34,.42,.5,.38,.31,.31,.44,.44,.42,.38,.44,.47,.39,.36,.53,.57,.35,.31,.39,1.28,.41,.4,.38,.38,.37,.39,.37,.96,1.2,.53,.31,.34,.61,.58,.52,.51,.45,.45,.45,.44,.32,.34,.2,.22,.28,.63,.49,.48,.47,.46,.43,.41,.4,1.22,.84,.32,.34,.42,.32,.34,.38,.4,1.2,.54,.42,.4,.38,.41,.36,.26,.41,.43,.42,.45,.51,.59,.49,.47,.42,.43,.49,.35,.37,.46,.52,.52,.52,.94,1.33,.35,.27,.32,.27,.3,.33,.31,1.28,1.2,.29,.33,.35,.37,.42,.36,.35,.31,.29,.28,.47,.45,.4,.36,.35,.48,.43,.37,.32,.3,.3,.28,.27,.99,1.25,.32,.19,.37,.44,.38,.42,.39,.27,.4,.46,.37,1.18,1.18,.38,.4,.48,.27,.38,.36,.35,.3,.49,.47,.51,.57,.57,.48,.31,.56,.58,.44,.55,.44,1.13,.71,.55,.43,1.11,1.12,.37,.42,.37,.11,.07,.03,.18,1.22,.48,.55,.58,.4,.53,.57,.6,.45,.2,.05,.02,.43,1.2,.6,.52,.52,1.15,1.08,.34,.2,.22,.21,.08,.03,.22,1.14,.57,.6,.5,.33,.13,.04,.03,1.1,1.01,.51,.33,.29,.4,.52,.51,.74,1.15,.45,.48,.37,1.15,.77,.58,.41,.41,.45,.44,.48,.98,1.1,.53,.5,.29,1.17,.38,.38,.33,.24,.23,.07,.03,1.17,1.29,.46,.35,.29,.45,.58,.58,.6,.39,.09,.05,.03,1.25,.97,.49,.41,.96,1.2,.4,.33,.41,.32,.2,.04,.04,1.22,1.07,.5,.43,.3,.21,.08,.04,.74,1.18,.45,.43,.39,.32,.38,.34,.36,.28,.41,.39,.42,.82,1.26,.4,.39,.34,.5,.58,.45,.46,1.23,.6,.66,.27,1.26,1.17,.52,.5,.26,.21,.08,.04,.15,1.25,.87,.57,.48,.29,.28,.28,.26,.2,.14,.06,.03,.37,1.22,.27,.36,.31,1.19,1.12,.43,.38,.21,.13,.06,.03,.88,1.26,.4,.38,.38,.15,.12,.06,.03,1.14,1.06,.6,.49,.31,.26,.4,.44,.39,1.18,.47,.52,.3,1.21,.92,.37,.24,.4,.5,.51,.48,.56,1.16,.3,.34,.4,.37,.37,1.2,.69,.42,.41,.41,.36,.72,1.17,.32,.33,.36,.42,.33,.28,.27,.45,.42,.56,.49,.52,.61,.51,.51,.41,.96,.96,.66,.57,1.17,.39,.54,.5,.45,.26,.36,1.23,.61,.39,.36,.39,.33,1.16,.42,.28,.32,.36,.35,.41,.34,.23,.12,.06,.02,.02,.02,.02,.01,.01,.01,.01,.01,.02,1.13,1.11,.4,.43,.67,1.21,.54,.5,.42,.56,.54,.54,.55,.53,.28,.3,.28,.41,.42,.46,.41,.48,.5,.41,.39,.51,1.26,.54,.51,.48,.72,1.1,.49,.29,.43,.43,.39,.35,.48,1.2,.62,.3,.35,.55,.46,.46,.43,.54,1.07,.52,.55,.41,.43,.41,.4,.32,1.09,.68,.42,.32,.49,1.15,.28,.33,.29,.29,.25,.22,.2,1.21,.98,.4,.39,1.07,1.16,.42,.23,.27,.27,.38,.35,.36,.28,.33,.24,.3,.46,.45,.42,.47,.43,.39,.37,.36,.76,1.2,.43,.42,.28,1.14,.59,.28,.32,.41,.45,.46,.47,1.14,.82,.39,.34,.39,.33,.21,.21,.21,1.13,.77,.21,.22,.35,.41,.4,.39,.35,.46,.47,.47,.49,1.25,.75,.37,.38,.28,.24,.2,.21,1.19,1.19,.47,.53,.5,1.21,.5,.53,.51,.45,.38,.41,.43,.5,.43,.4,.37,.36,.44,.34,.34,.37,.43,.46,.46,.45,1.21,.45,.31,.44,1.01,1.12,.35,.25,.3,.33,.41,.38,.51,1.19,.31,.34,.36,.39,.36,.31,.33,.29,1.13,.37,.25,.32,.39,.33,.33,.32,1.14,1.15,.37,.3,1.03,1.15,.46,.3,.21,.3,.43,.32,.36,1.19,.76,.45,.29,1.14,1.17,.46,.4,.41,.45,.48,.49,.36,.43,.39,.34,.34,.35,.34,.37,.37,.34,1.2,1.02,.29,.32,.57,.51,.47,.46,1.2,.6,.35,.4,1.07,1.21,.45,.31,.27,.24,.2,.28,.38,.5,.38,.4,.51,1.2,.37,.46,.47,.38,.42,.45,.22,.17,1.17,.52,.26,.38,.41,.4,.35,.35,.42,.55,.52,.46,.44,1.15,.39,.49,.48,1.22,.73,.39,.36,.52,.53,.58,.59,.6,.65,.67,.67,.61,.53,.41,.42,.45,.5,.51,.52,.56,1.2,.75,.48,.45,.56,1.18,.37,.37,.32,.42,.41,.39,.39,1.17,.81,.41,.31,.34,.27,.32,.3,.48,1.14,.34,.26,.26,.32,.33,.37,.32,1.17,.72,.31,.29,.89,1.12,.45,.32,.3,.33,.26,.35,.37,1.15,.86,.42,.42,1.14,1.21,.42,.41,.34,.47,.44,.47,.45,.48,.43,.38,.4,.5,.53,.49,.39,.42,.42,.42,.48,.83,1.16,.32,.29,.21,1.18,1.1,.29,.19,.44,.43,.46,.46,.78,1.18,.6,.59,.41,.53,.46,.41,.38,1.1,.75,.19,.26,.28,.33,.25,.3,.27,.25,.32,.36,.36,1.25,.98,.35,.45,.3,.29,.36,.37,.73,1.21,.44,.31,.36,1.23,.51,.38,.35,.44,.5,.49,.38,.36,.45,.45,.39,.4,.42,.35,.29,.26,.26,.23,.24,.27,1.18,.93,.46,.34,.54,1.18,.55,.45,.45,.43,.35,.41,.37,1.2,.62,.36,.34,.32,.31,.31,.31,.31,1.17,.37,.27,.37,.36,.34,.22,.23,1.04,1.11,.3,.34,.35,1.26,.84,.34,.32,.46,.31,.32,.38,1.21,1.11,.61,.33,.82,1.15,.39,.3,.29,.36,.43,.42,.32,.27,.34,.3,.27,.26,.37,.47,.42,.41,.33,.34,.32,.39,1.2,.54,.49,.35,1.15,1.18,.48,.45,.39,.54,.46,.47,.38,1.2,.63,.41,.34,.4,.36,.37,.22,1.07,1.17,.42,.36,.27,.28,.46,.43,.41,1.23,1,.46,.28,.24,.24,.26,.24,.34,.35,.31,.22,.82,1.24,.54,.55,.63,.42,.28,.25,.27,.48,.64,.68,.6,.55,.54,.47,.37,.43,.62,.66,.59,.59,.6,.5,.6,.53,.56,1.24,.54,.58,.46,.46,.42,.49,.43,.41,.54,.49,.49,.48,.48,.62,.58,.51,.69,.54,.58,.51,.47,.48,.5,.5,.34,.45,.48,.52,.75,1.3,.47,.4,.37,.43,.42,.43,.42,1.2,.99,.49,.32,1.11,1.23,.54,.46,.43,.42,.43,.43,.47,.53,.4,.35,.35,.36,.6,.61,.6,.56,.6,.62,.66,.57,.45,.5,.44,.44,1.26,.86,.48,.48,.37,.46,.5,.51,.46,.66,.72,.66,.65,.44,.57,.65,.66,.57,.49,.56,.57,.55,.55,.6,.6,.54,.33,.48,.49,.55,1.2,1.28,.46,.46,.29,.5,.45,.5,.74,1.25,.36,.51,.51,1.27,.82,.38,.36,.4,.48,.34,.37,.5,.51,.36,.4,.36,.39,.54,.48,.49,.37,.5,.51,.43,.39,.6,.52,.51,.77,1.28,.34,.31,.32,.34,.43,.48,.44,.69,.64,.65,.59,.48,.39,.38,.37,.35,.45,.53,.52,.44,.5,.5,.48,.44,.45,.66,.7,.71,.54,1.28,.44,.45,.45,.54,.67,.64,.65,1.31,.77,.47,.4,.98,1.21,.35,.37,.41,.46,.46,.44,.47,.5,.68,.68,.65,.52,.44,.4,.39,.31,.69,.56,.59,.58,.49,.32,.33,.34,1.26,1.26,.59,.48,.41,.53,.59,.6,.43,.57,.41,.43,.44,.36,.45,.32,.33,.54,.59,.55,.52,.42,.51,.47,.37,.49,.51,.54,.5,.43,1.25,1.3,.44,.3,.55,.48,.3,.37,.33,.26,.29,.3,.3,1.19,.67,.51,.49,.41,.46,.5,.53,.54,.58,.63,.61,.53,.44,.42,.35,.37,.46,.66,.65,.62,.46,.49,.48,.51,.45,1.22,.51,.47,.47,.38,.37,.34,.37,.51,.49,.45,.44,.43,.62,.65,.63,.6,.46,.43,.4,.38,.28,.4,.58,.63,.59,.52,.41,.36,.46,1.26,.37,.35,.34,.39,.53,.55,.57,1.21,1.27,.33,.51,.55,1.21,.51,.52,.41,.29,.2,.18,.21,.41,.54,.52,.45,.4,.29,.41,.33,.38,.62,.6,.61,.58,.39,.45,.47,.47,1.26,1.28,.5,.46,.46,.37,.36,.34,.27,.52,.59,.57,.55,.48,.49,.53,.53,.43,.47,.57,.6,.47,1.33,.7,.47,.46,.46,.64,.59,.59,1.09,1.28,.51,.48,.49,.49,.59,.57,.57,1.2,.96,.26,.2,1.05,1.16,.55,.56,.4,.4,.37,.38,.4,.47,.57,.59,.56,.46,.43,.47,.47,.29,.63,.5,.53,.48,.43,.28,.31,.4,1.3,.45,.35,.39,.33,.29,.34,.39,.56,.65,.65,.58,.58,.49,.5,.57,.59,.49,.5,.44,.46,.33,.41,.54,.52,.58,.64,.76,.67,.64,1.28,.98,.45,.47,.34,.42,.52,.51,.94,1.24,.53,.43,.38,1.21,.48,.34,.45,.32,.48,.54,.53,.47,.67,.71,.64,.58,.5,.41,.41,.44,.51,.63,.53,.51,.45,.44,.48,.51,.95,1.3,.42,.65,.66,.5,.52,.58,.58,.47,.44,.53,.3,.28,.43,.45,.42,.38,.45,.37,.57,.38,1.28,.67,.39,.26,.26,.42,.41,.47,.48,1.28,.45,.5,.37,.4,.31,.33,.31,.28,.38,.21,.25,1.18,1.14,.38,.44,.51,.46,.23,.27,.25,.4,.38,.4,.42,.3,.35,.36,.31,.24,.41,.51,.55,.53,.53,.39,.24,.2,1.26,.89,.48,.38,.37,.23,.3,.34,.36,.48,.68,.56,.55,1.16,.48,.44,.43,1.19,1.02,.6,.62,.48,.38,.26,.27,.28,.37,.53,.55,.49,1.29,1.04,.34,.41,.32,.4,.4,.43,.59,1.21,.59,.44,.37,1.2,.52,.41,.43,.29,.38,.51,.53,.4,.46,.42,.42,.42,.41,.24,.23,.21,.32,.62,.54,.51,.49,.41,.25,.21,.44,1.27,.55,.58,.51,.41,.43,.43,.41,.29,.48,.59,.55,.44,.32,.22,.23,.23,.34,.51,.48,.47,1.22,.77,.23,.29,.3,.41,.53,.47,.59,1.27,.52,.64,.6,.42,.49,.52,.48,1.23,.83,.34,.51,1.19,1.14,.52,.53,.45,.27,.24,.29,.32,.26,.41,.58,.54,.48,.52,.47,.47,.49,.5,.46,.47,.47,.47,.49,.52,.49,1.26,.91,.35,.32,.38,.4,.4,.41,.29,.54,.66,.57,.55,1.2,.94,.47,.23,1.08,1.14,.46,.44,.32,.28,.28,.25,.33,.37,.5,.45,.5,1.31,1.27,.34,.27,.29,.55,.54,.53,.45,1.2,.46,.36,.42,1.17,.76,.36,.44,.36,.51,.56,.5,.46,.53,.53,.55,.44,.42,.35,.39,.38,.3,.59,.64,.54,.54,.33,.35,.34,.67,1.22,.32,.51,.52,.35,.47,.46,.45,.44,.36,.45,.47,.36,.33,.43,.36,.32,.33,.56,.52,.48,1.22,1.02,.46,.44,.45,.3,.41,.27,.27,1.31,.7,.41,.44,.39,.34,.31,.31,.38,.58,.47,.45,1.12,1.21,.5,.42,.5,.44,.25,.29,.27,.32,.38,.38,.39,.34,.35,.31,.33,.33,.32,.65,.63,.65,.63,.4,.37,.35,1.25,.83,.39,.48,.4,.32,.34,.39,.31,.5,.54,.5,.5,1.2,.5,.49,.51,.99,1.19,.47,.47,.49,.33,.17,.24,.27,.31,.4,.45,.43,1.01,1.31,.5,.54,.38,.36,.45,.45,.61,1.18,.47,.42,.27,1.18,1.05,.26,.45,.3,.32,.45,.43,.39,.43,.53,.46,.4,.42,.36,.32,.24,.23,.41,.66,.64,.56,.46,.33,.21,.25,1.26,.45,.45,.43,.4,.43,.49,.5,.39,.56,.55,.55,.52,.43,.25,.25,.23,.24,.35,.4,.39,1.18,1.26,.33,.22,.3,.42,.4,.43,.39,1.25,.76,.41,.31,.39,.42,.44,.42,1.05,1.21,.51,.45,.34,1.14,.58,.46,.36,.4,.28,.34,.37,.25,.39,.47,.49,.44,.47,.48,.57,.58,.44,.5,.57,.58,.53,.51,.56,.57,.9,1.21,.46,.45,.42,.35,.4,.42,.43,.33,.54,.62,.56,1.17,1.18,.44,.31,.74,1.22,.48,.29,.38,.38,.34,.33,.28,.31,.57,.55,.56,.89,1.25,.43,.43,.26,.41,.44,.42,.38,1.24,.5,.46,.5,1.08,1.13,.26,.46,.45,.46,.53,.49,.46,1.22,.67,.41,.5,.41,.38,.4,.4,.29,.53,.5,.52,.48,.36,.37,.35,.37,.44,.59,.6,.53,.81,1.17,.52,.44,.42,1.19,.47,.45,.45,.31,.25,.31,.29,.34,.39,.54,.51,.99,1.24,.49,.35,.42,.81,.89,.66,.52,.54,.77,.8,.57,.66,.76,.81,.6,.59,.77,.83,.48,.83,.79,.67,.62,.51,.44,.49,.56,.53,.48,.46,.5,.48,.36,.22,.34,.33,.17,.33,.52,.4,.54,.56,.58,.78,.77,.77,.72,.72,.63,.24,.19,.26,.27,.18,.23,.2,.13,.09,.06,.03,.02,.01,.01,0,0,0,0,0,0,.01,.03,.53,1,.9,.53,.56,.59,.54,.51,.51,.47,.48,.49,.45,.28,.09,.33,.18,.22,1.28,.59,.49,.52,.48,.47,1.21,1.08,.6,.48,.55,.54,.22,1.1,.62,1.07,.63,.41,.66,.61,.57,.6,1.29,1.21,.64,.45,.37,.35,.31,.22,.1,.04,.04,.04,.02,.01,.02,.01,.01,.01,.01,.01,.01,.01,.01,.01,0,0,0,.02,.09,.47,.78,.69,.64,1.24,1.32,.44,.49,.4,.31,.34,.22,.37,1.31,.5,.36,.23,1.19,1.24,.37,.36,.33,.4,.57,1.23,.39,.32,.59,.56,.42,1.07,.96,1.16,.59,.34,.48,.57,.48,.45,.52,1.09,1.29,.36,.57,.48,.44,.31,.22,.06,.04,.04,.04,.02,.02,.02,.01,.01,.01,.01,.01,.01,.01,0,0,1.34,1.09,.3,.24,.32,.59,.73,.52,.47,1.26,.5,.6,.54,.54,.5,.55,.52,.23,.12,.24,.24,.84,1.28,.5,.56,.59,.53,.66,1.23,.55,.43,.35,.21,.31,.27,1.14,1.18,.89,.66,.46,.55,.57,.36,.33,.38,1.26,.94,.63,.66,.59,.65,.49,.2,.12,.04,.04,.03,.02,.02,.02,.01,.01,.01,.01,.01,.01,.01,.01,.14,1.38,.6,.32,.27,.36,.57,.4,.53,1.06,1.35,.55,.56,.44,.5,.58,.56,.39,1.3,.56,.42,.29,1.15,1.03,.51,.65,.66,.63,1.27,1.26,.43,.22,.17,.23,.31,.4,1.04,.85,1,.52,.63,.66,.54,.32,.32,1.28,.89,.59,.46,.44,.43,.36,.3,.14,.04,.04,.04,.02,.02,.02,.01,.01,.01,.01,.01,.01,.01,.01,.01,1.29,1.32,.36,.24,.37,.85,.87,.57,.57,1.34,1.28,.63,.65,.51,.61,.69,.58,.39,.15,.2,.18,.28,1.29,.42,.45,.45,.49,.55,1.27,.94,.49,.34,.2,.26,.25,1.16,1.01,.34,.49,.49,.51,.27,.39,.43,.41,1.28,.54,.56,.37,.22,.22,.19,.14,.04,.04,.04,.02,.02,.02,.03,.01,.01,.01,.01,.01,.01,0,.01,.01,.01,.01,0,.01,.44,.61,.49,.56,.58,1.26,.53,.56,.42,.27,.25,.3,.49,1.31,.92,.29,.29,1.24,1.1,.51,.51,.22,.22,.44,1.2,.8,.6,.64,.6,.55,.27,.46,.36,1.16,.42,.43,.6,.61,.72,.73,1.27,1.3,.38,.31,.45,.44,.48,.43,.12,.08,.03,.04,.02,.01,.02,.01,.01,.01,.01,.01,.01,.01,0,0,.41,1.31,.37,.21,.22,.68,.68,.44,.53,1.24,1.28,.55,.51,.44,.37,.25,.34,.24,.25,.26,.21,.36,1.25,.52,.45,.81,.78,.7,1.19,1.18,.47,.59,.66,.53,.42,1.01,1.09,.34,1.15,.39,.56,.65,.67,1.17,1.11,.43,.71,.6,.65,.68,.63,.63,.42,.13,.05,.02,.01,.02,.01,.01,.06,.05,.01,.01,.03,.06,.04,.01,.01,1.29,1.35,.25,.2,.4,.19,.1,.05,.02,1.33,1.26,.83,1.42,.39,.7,.64,.55,.38,.39,.24,.25,.99,1.16,.55,.43,.43,.32,.46,.54,.45,.59,.61,.58,1.25,.65,.48,.35,.26,.28,.45,.45,.55,.58,.46,.38,.6,.47,.42,.67,.54,1.27,1,.42,.44,.44,.59,1.31,.42,.43,.46,.49,.39,.67,.52,.57,.54,.43,1.31,.86,.49,.49,.58,.46,.64,.63,.5,.49,1.31,1.09,.33,.44,.45,.73,.6,.6,.63,1.12,.53,.57,.48,1.3,.62,.47,.18,.24,.27,.48,.45,.38,.61,.49,.69,1.26,.39,.48,.47,.42,.39,.57,.54,.48,.31,.23,.39,.47,.46,.62,.47,1.06,1.3,.52,.51,.38,.41,1.31,.93,.48,.32,.31,.5,.7,.58,.42,1.35,.73,.4,.48,.4,.39,.45,.44,.36,.61,.48,.46,.42,.59,.53,.7,.6,.86,.77,.8,.79,.96,1.07,.79,.45,.95,1.17,.46,.29,.41,.32,.45,.38,.51,.5,.55,.38,1.3,1.03,.36,.35,.3,.35,.49,.39,.4,.34,.32,.45,.6,.49,.67,.46,.42,1.3,.78,.45,.41,.33,.84,1.34,.52,.53,.41,.28,.3,.4,.35,.32,.45,.4,1.21,1.31,.57,.37,.38,.41,.4,.48,.54,.49,1.31,1.36,.58,.46,.36,.48,.45,.47,.48,.65,.53,.56,.48,1.3,1.19,.43,.33,.43,.53,.55,.34,.28,.32,.23,.91,1.25,.35,.43,.45,.48,.63,.62,.61,.68,.67,.64,.58,.5,.51,.49,.48,.49,1.27,.64,.27,.22,.26,1.19,1.36,.47,.44,.46,.35,.31,.36,.3,.35,.49,.5,.96,.83,.48,1.28,.49,.35,.43,.36,.42,.39,1.28,.47,.37,.36,.46,.87,1,.86,1.19,1.26,.58,.45,.39,1.08,.43,.38,.31,.3,.25,.4,.44,1.16,1.12,.36,.34,.46,.43,1.23,1.18,.43,.58,.46,.44,.42,.31,.31,.45,.42,.36,.5,.4,.34,.54,.39,1.02,.9,.62,1.13,.56,.43,.28,.22,.34,.48,.45,.85,1.18,.36,.38,.51,.44,.98,1.21,.49,.45,.51,.44,.4,1.17,1.18,.34,.32,.29,.55,.45,.48,.47,1.26,.92,.46,.33,1.09,.67,.38,.37,.33,.14,.41,.43,.43,1.12,.68,.23,.42,.44,.68,1.23,.32,.34,.48,.38,.35,.32,.22,.28,.49,.42,.4,.37,.28,.57,.57,.49,1,.47,1.03,1.2,.36,.37,.43,.43,.32,.45,.33,.44,.45,.34,.39,.55,.43,1.18,.83,.4,.59,.47,.42,.38,.56,.55,.48,.5,.5,1.13,.67,.52,.49,.61,.52,.53,.43,1.17,.42,.27,.42,.4,.34,.39,.34,1.09,1.27,.52,.33,.43,.31,1.18,.92,.33,.35,.39,.48,.59,.44,.37,.38,.34,.26,.41,.4,.43,.5,.5,1.04,1.03,.3,1.15,.88,.36,.38,.29,.2,.39,.41,.39,.41,.38,.35,.46,.57,1.2,1.29,.42,.45,.45,.4,.45,.4,1.28,.58,.52,.44,.4,.45,.4,.47,.54,.56,.44,.53,.9,1.22,.2,.44,.44,.37,.37,.53,.49,.61,.52,.45,.54,.49,.6,1.26,.6,.51,.39,.48,.47,.56,.47,.45,.25,.2,.34,.38,.37,.49,.41,.55,1.07,.74,.6,1.18,.51,.4,.37,.4,.24,.29,.33,.35,.48,.44,.4,.43,.44,1.21,.73,.21,.42,.37,.4,.38,1.22,1.12,.3,.25,.32,.7,.86,.82,.88,1.09,.42,.38,.45,1.12,.92,.35,.41,.43,.39,.44,.43,.48,.5,.51,.51,.51,.52,.48,.47,.46,.45,.45,.44,.42,.41,.4,.39,.38,.36,.35,.35,.34,.36,.37,.38,.39,.4,.4,.41,.41,.42,.41,.41,.42,.46,.47,.5,.51,.54,.54,.55,.55,.56,.55,.56,.54,.54,.52,.51,.5,.5,.49,.51,.52,.55,.56,.56,.56,.54,.42,.24,.18,.22,.25,.13,.12,.12,.13,.14,.15,.14,.14,.13,.12,.12,.12,.12,.13,.14,.15,.16,.15,.15,.14,.13,.13,.13,.13,.14,.14,.14,.13,.14,.15,.16,.16,.16,.15,.15,.14,.13,.13,.13,.14,.15,.15,.15,.15,.15,.15,.16,.16,.15,.15,.14,.15,.15,.16,.16,.17,.12,.09,.06,.03,.03,.01,.02,.08,.17,.08,.21,.11,.07,.07,.07,.07,.07,.06,.07,.06,.06,.07,.06,.07,.06,.06,.06,.06,.07,.06,.06,.06,.06,.06,.06,.05,.06,.06,.06,.06,.06,.06,.06,.06,.06,.05,.06,.06,.05,.05,.05,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.06,.05,.1,.1,.11,.12,.1,.1,.08,.02,.01,.02,.01,.2,.39,.26,.26,.27,.27,.26,.26,.25,.26,.27,.27,.26,.26,.27,.28,.29,.29,.28,.27,.26,.26,.27,.28,.27,.27,.28,.29,.29,.29,.29,.29,.29,.29,.29,.29,.28,.26,.25,.26,.28,.28,.28,.28,.28,.29,.29,.31,.31,.3,.29,.29,.28,.27,.29,.29,.29,.29,.28,.27,.13,.08,.03,.04,.03,.01,.01,.02,.04,.13,.21,.2,.17,.17,.16,.16,.17,.17,.17,.15,.15,.13,.11,.11,.1,.09,.09,.1,.1,.11,.12,.14,.17,.19,.23,.25,.23,.21,.21,.21,.2,.2,.21,.22,.24,.25,.27,.3,.32,.34,.36,.38,.39,.4,.4,.4,.38,.37,.35,.34,.34,.35,.35,.37,.39,.41,.46,.48,.44,.44,.41,.4,.28,.09,.03,.03,.05,.19,.26,.19,.19,.19,.19,.19,.17,.17,.18,.19,.2,.19,.18,.17,.17,.2,.2,.21,.19,.17,.16,.17,.17,.18,.17,.16,.17,.17,.18,.19,.2,.2,.18,.17,.16,.17,.19,.19,.19,.18,.17,.17,.18,.2,.21,.21,.2,.19,.18,.19,.21,.2,.21,.19,.18,.18,.18,.2,.2,.09,.07,.04,.03,.02,.02,.01,.02,.03,.1,.33,.12,.07,.08,.07,.07,.08,.06,.07,.06,.07,.07,.07,.06,.07,.06,.07,.06,.06,.06,.07,.07,.06,.06,.06,.08,.06,.06,.06,.06,.06,.07,.06,.06,.06,.05,.06,.05,.06,.06,.06,.06,.05,.06,.06,.06,.06,.06,.06,.06,.06,.06,.05,.05,.07,.06,.06,.08,.09,.08,.06,.03,.03,.03,.03,.01,.01,.05,.24,.34,.25,.22,.22,.24,.26,.25,.25,.23,.23,.26,.28,.27,.26,.24,.25,.27,.26,.27,.25,.24,.25,.27,.29,.28,.28,.27,.27,.29,.29,.29,.29,.28,.27,.27,.28,.28,.27,.25,.25,.26,.26,.28,.29,.29,.28,.28,.28,.29,.29,.3,.32,.28,.28,.28,.29,.3,.31,.31,.13,.1,.02,.03,.02,.02,.02,.03,.21,.34,.34,.28,.27,.27,.27,.29,.29,.29,.29,.29,.28,.26,.24,.23,.22,.2,.19,.19,.18,.17,.16,.15,.15,.16,.19,.17,.14,.12,.1,.08,.05,.04,.02,.02,.03,.04,.06,.09,.11,.13,.16,.18,.19,.2,.21,.21,.21,.21,.22,.23,.25,.25,.26,.28,.29,.32,.36,.35,.36,.39,.37,.35,.36,.35,.17,.03,.05,.23,.24,.18,.18,.17,.19,.18,.17,.17,.16,.17,.17,.18,.18,.18,.18,.18,.17,.16,.16,.17,.17,.18,.18,.17,.17,.17,.17,.17,.17,.18,.19,.19,.18,.17,.16,.16,.16,.18,.19,.19,.19,.18,.16,.17,.17,.18,.19,.19,.19,.2,.2,.19,.19,.19,.2,.2,.2,.2,.2,.2,.13,.13,.13,.13,.03,.04,.07,.05,.31,.13,.09,.09,.08,.09,.09,.08,.09,.08,.08,.09,.07,.09,.08,.08,.09,.09,.08,.08,.07,.08,.08,.08,.09,.09,.1,.08,.08,.08,.08,.08,.08,.08,.08,.08,.07,.08,.08,.08,.07,.07,.08,.07,.07,.07,.07,.07,.07,.07,.08,.07,.07,.07,.07,.08,.07,.08,.12,.1,.06,.03,.01,.01,.01,.01,.01,.02,.23,.4,.33,.32,.3,.28,.27,.27,.3,.32,.32,.3,.28,.26,.26,.27,.3,.31,.29,.28,.3,.31,.31,.3,.3,.3,.3,.3,.32,.33,.32,.31,.31,.3,.3,.33,.34,.35,.35,.33,.31,.3,.29,.31,.33,.33,.33,.32,.31,.3,.3,.3,.32,.32,.32,.31,.32,.33,.34,.33,.33,.28,.05,.03,.02,.03,.02,.02,.57,1.33,.83,.71,.68,.51,.84,.7,.73,.74,.99,.83,.73,.66,.75,.71,.71,.71,.59,.79,.53,.54,.62,.76,.7,.67,1.17,1.37,.58,.58,.55,.51,.39,.21,.26,.67,1.08,.97,.84,.74,.52,.38,.4,.38,.71,.54,.5,.32,.72,.74,.7,.68,.54,.69,.59,.63,.61,.81,.79,.81,.86,1.1,1.01,.88,.79,1.03,.87,.6,.64,.5,1.34,.36,.49,.36,.38,.4,.37,.35,.64,.64,.59,.58,.51,.57,.58,.6,.58,.67,.53,.59,.52,.59,.56,.54,.58,1.4,.83,.48,.43,.54,.6,.54,.54,.54,.68,.6,.55,.54,.5,.44,.35,.33,.64,.7,.57,.56,.58,.55,.48,.42,.43,.64,.57,.52,.46,.48,.48,.48,.53,.54,.7,.57,.56,.63,.6,.53,.49,.51,1.37,1.15,.43,.19,.39,.36,.27,.29,.34,.53,.63,.42,.41,.55,.4,.26,.28,.36,.52,.49,.4,.39,.39,.53,.46,.47,1.41,1.2,.3,.43,.59,.59,.56,.62,.54,.41,.36,.35,.36,.33,.36,.38,.36,.35,.28,.29,.32,.36,.35,.31,.14,.27,.46,.27,.18,.18,.39,.26,.3,.25,1.41,.99,.25,.21,.32,.46,.4,.41,1.31,1.41,.31,.57,.58,.6,.59,.63,.64,.55,.41,.42,.47,.49,.65,.46,.35,.29,.47,.45,.48,.43,.4,.36,.33,.29,.26,.47,.63,.52,.68,1.42,.63,.65,.43,.5,.66,.67,.71,.71,.58,.44,.33,1.41,1.31,.48,.35,.48,.45,.49,.46,.4,.69,.57,.54,.47,.63,.7,.69,.7,.65,.64,.54,.5,.55,.66,.74,.6,.62,1.37,1.19,.76,.51,.45,.33,.31,.28,.27,.66,.6,.61,.51,.68,.5,.51,.51,.67,.74,.59,.61,.57,.72,.51,.49,.55,1.36,.81,.37,.28,.62,.57,.55,.59,.44,.59,.62,.64,.63,.5,.44,.44,.56,1.01,.87,.8,.81,.75,.76,.75,.76,.6,.89,.75,.66,.69,.86,.62,.64,.69,1,.99,.85,.87,1.01,.92,.71,.51,.39,1.33,.73,.46,.53,.56,.64,.66,.59,.56,.71,.66,.64,.61,.55,.45,.44,.44,.79,.65,.62,.55,.59,.34,.2,.26,1.11,1.4,.57,.46,.44,.64,.67,.62,.51,.72,.76,.68,.58,.58,.64,.52,.59,.53,.67,.69,.61,.6,.78,.73,.64,.61,.69,.62,.57,.6,.54,.54,.51,.48,.54,.45,.49,.52,.44,.57,.68,.66,.5,1.29,1.36,.26,.27,.29,.26,.14,.15,.27,.49,.42,.35,.34,.46,.45,.26,.31,.55,.55,.37,.2,.21,.44,.41,.32,.35,1.32,1.09,.22,.25,.39,.43,.46,.4,.4,.47,.25,.26,.26,.45,.43,.31,.33,1.29,1.34,.44,.35,.25,.25,.26,.18,.4,.49,.49,.46,.44,.46,.38,.43,.45,.47,.43,.46,.45,.44,.62,.43,.38,.39,1.32,.48,.37,.37,.55,.51,.47,.47,.88,1.35,.38,.68,.55,1.39,.53,.54,.51,.38,.45,.44,.44,.48,.65,.68,.61,.53,.41,.46,.47,.47,1.42,.88,.3,.41,.53,.58,.57,.59,.69,.68,.66,.63,1.03,1.36,.47,.52,.54,.49,.44,.36,.51,.5,.5,.48,.44,.42,.33,.53,.41,.39,.81,.61,.77,.75,.56,.64,.6,.57,.93,1.27,.7,.77,.45,.81,.78,.78,.74,.65,.49,.35,.34,1.2,1.17,.45,.38,.2,.18,.18,.16,.17,.16,.16,.17,.11,.11,.09,.11,.1,.97,1.28,.32,.33,.48,1.19,.29,.25,.2,.22,.15,.09,.21,.16,.15,.18,.19,.43,1.21,.39,.32,.31,.31,.14,.17,.18,.41,.2,.32,.32,.58,.92,.84,.86,.78,1.26,.69,.56,.5,1.11,.98,.58,.57,.79,1.12,.7,.45,.23,.27,.21,.21,.28,1.2,1,.4,.42,.16,.15,.15,.17,.15,.16,.09,.07,.11,.13,.08,.06,.06,1.26,1.22,.37,.36,.91,1.25,.44,.26,.17,.14,.14,.11,.21,.23,.18,.22,.25,1.22,1.24,.36,.33,.15,.15,.11,.19,.25,.23,.16,.18,.22,.32,.31,.26,.18,.99,1.25,.35,.33,.35,1.28,.42,.43,.34,.64,.66,.53,.53,.52,.31,.17,.27,.84,1.32,.54,.55,.37,.17,.2,.21,.21,.23,.17,.16,.16,.19,.11,.04,.06,.76,1.33,.31,.38,.33,1.21,.57,.34,.18,.27,.21,.16,.22,.39,.38,.34,.33,.59,1.3,.63,.6,.59,.31,.38,.25,.25,.24,.21,.17,.13,.14,.22,.1,.14,.11,1.31,.88,.35,.37,1.13,1.22,.29,.29,.52,1.22,.43,.35,.74,.81,.78,.64,.56,1.15,1.16,.55,.43,.36,.22,.13,.21,.24,.71,.64,.6,.56,.55,.41,.17,.12,1.3,1.17,.27,.32,.73,1.19,.3,.27,.17,.17,.16,.11,.13,.71,.56,.49,.49,.99,1.12,.77,.83,.8,.73,.76,.76,.77,.71,.42,.15,.21,.5,.51,.48,.42,.55,1.29,.67,.77,.55,1.22,.79,.7,.55,.85,.85,.8,.8,.78,.46,.32,.29,.48,1.21,.34,.39,.28,.25,.21,.17,.18,.22,.22,.14,.1,.09,.12,.12,.13,.33,1.28,.39,.26,.26,1.25,.99,.28,.11,.12,.17,.09,.15,.21,.18,.24,.22,.23,1.28,.47,.34,.39,.22,.15,.18,.17,.35,.27,.42,.25,.24,.89,.83,.82,.83,1.26,.82,.7,.48,1.2,1.18,.84,.7,.46,.83,.8,.67,.51,.33,.27,.28,.29,1.19,1.28,.5,.5,.47,.21,.25,.15,.16,.13,.18,.09,.13,.12,.09,.07,.07,1.12,1.24,.23,.28,.55,1.24,.35,.23,.2,.16,.16,.14,.23,.29,.27,.25,.17,.33,1.23,.42,.22,.2,.16,.09,.17,.27,.29,.23,.23,.2,.24,.24,.22,.18,.34,1.24,.52,.38,.39,1.26,.99,.52,.25,.4,.6,.62,.55,.51,.32,.23,.28,.4,1.26,.75,.5,.4,.2,.22,.22,.22,.22,.21,.17,.16,.17,.16,.05,.05,.06,1.25,.98,.29,.38,1.15,1.22,.45,.26,.23,.21,.2,.2,.29,.37,.35,.34,.37,1.26,1.14,.67,.54,.52,.3,.25,.22,.26,.27,.22,.14,.15,.16,.16,.09,.08,1.26,1.22,.36,.21,.74,1.26,.36,.2,.19,.12,.16,.19,.41,.91,.76,.69,.63,1.23,1.35,.63,.67,.47,.26,.14,.13,.16,.65,.62,.68,.59,.58,.49,.3,.11,.71,1.26,.31,.33,.23,1.23,.38,.24,.19,.22,.19,.2,.16,.53,.58,.47,.48,1.09,1.17,.91,.91,.87,.78,.76,.83,.81,.77,.48,.38,.39,.68,.86,.79,.74,.74,1.25,.7,.81,.57,1.15,.78,.62,.54,.49,.68,.63,.64,.68,1.12,.44,.62,.6,1.15,.84,.54,.44,.5,.64,.57,.49,.56,.58,.55,.56,.55,.71,.74,.68,.68,1.27,.89,.61,.65,1.15,1.13,.66,.46,.49,.6,.63,.57,.53,.57,.5,.56,.59,1.2,1.1,.6,.49,.66,.64,.58,.69,.74,.54,.24,.23,.31,.29,.34,.27,.16,1,1.22,.27,.38,.4,1.18,.48,.49,.42,.52,.6,.61,.6,.55,.48,.46,.47,.65,1.15,.58,.53,.53,.57,.59,.62,.56,.55,.54,.52,.54,.57,.67,.6,.56,.45,1.28,.51,.55,.6,1.17,.98,.54,.52,.43,.65,.57,.49,.43,.64,.54,.61,.6,1.15,.54,.59,.69,.43,.42,.24,.25,.28,.24,.17,.47,.73,1.16,.42,.37,.23,.28,.27,.34,.39,1.16,1.25,.33,.44,.44,.51,.46,.4,.41,.39,.36,.37,.39,1.26,.79,.47,.48,.4,.64,.61,.56,.56,.59,.54,.52,.59,.61,.24,.27,.35,1.2,1.25,.31,.51,.9,1.22,.24,.23,.25,.45,.61,.6,.51,.54,.34,.49,.39,1.19,1.27,.46,.42,.38,.28,.42,.48,.52,.58,.58,.44,.46,.65,.69,.55,.56,.54,.44,.34,.36,.68,1.25,.45,.57,.62,.55,.39,.4,.41,.94,1.24,.35,.42,.36,1.17,.68,.67,.3,.54,.55,.44,.44,.42,.44,.43,.44,.47,.52,.46,.45,.39,1.3,.79,.48,.51,1.14,1.1,.25,.48,.45,.61,.62,.57,.53,.43,.39,.42,.44,1.25,.49,.52,.54,.52,.64,.53,.61,.96,1.34,.43,.54,.56,.4,.26,.27,.26,.45,.5,.47,.64,.99,1.24,.68,.61,.59,1.18,.49,.55,.55,1.23,.56,.62,.45,1.25,.82,.5,.49,.37,.46,.54,.51,.32,.56,.55,.55,.48,.57,.6,.61,.61,1.18,1.29,.47,.45,.51,1.19,.58,.54,.38,.4,.48,.52,.31,.48,.6,.57,.41,1.2,1.29,.65,.47,.29,.31,.4,.49,.6,1.28,1.2,.49,.32,.61,.61,.5,.51,.68,1.25,.4,.55,.46,1.13,.75,.5,.56,1.22,1.22,.46,.44,.78,1.2,.64,.64,.55,1.2,.61,.53,.29,.46,.54,.54,.58,.55,.6,.66,.65,.41,.72,.73,.7,.57,1.21,.52,.51,.6,1.12,.61,.61,.61,.45,.4,.44,.52,.31,.68,.72,.69,.51,1.28,1.1,.55,.51,.37,.52,.6,.64,.39,1.29,.56,.53,.51,1.24,.98,.41,.41,.53,.55,.52,.58,1.25,1.25,.52,.6,.48,1.23,.35,.59,.45,1.27,.69,.52,.61,1.26,1.1,.43,.51,.37,.59,.67,.82,.57,.38,.52,.57,.57,.48,.63,.68,.63,.69,1.22,.55,.34,.41,1.25,.6,.3,.36,.42,.52,.49,.42,.65,.69,.78,.55,.5,1.2,.72,.69,.54,.6,.66,.87,.57,1.32,1.27,.55,.54,.48,.57,.66,.64,.68,1.21,.59,.59,.59,1.24,.6,.53,.63,1.03,1.19,.58,.39,.82,1.23,.57,.64,.41,1.22,.33,.46,.57,.41,.6,.65,.51,.46,.4,.52,.38,.56,.54,.61,.64,.36,1.28,.82,.51,.37,1.1,1.17,.56,.37,.4,.41,.52,.57,.53,.67,.79,.68,.48,1.12,.67,.58,.75,.44,.6,.76,.66,.54,1.14,.58,1.26,.51,.59,.59,.57,.51,.57,.49,.6,.54,.49,.44,.24,.11,.03,.02,.01,.01,.01,.01,.01,.01,.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.05,.05,.03,.01,.01,.01,.01,0,.02,.06,.04,.02,.01,.01,.03,.07,.07,.1,.07,.02,.01,.01,.01,.01,.02,.03,1.35,1.3,.63,.61,.64,.64,.63,.67,.7,.67,.67,.64,.64,1.23,1.04,.58,.39,.35,.51,.41,.42,.43,.42,.39,.43,.43,.43,.44,.44,.44,1.23,1.27,.34,.43,.88,1.28,.33,.39,.39,.4,.48,1.23,.59,.59,.55,.54,.55,.47,.42,.87,1.06,.33,.48,.39,.31,.31,1.23,.91,.49,.43,.41,.4,.41,.38,1,1.21,.46,.53,.52,1.18,.46,.42,.39,.44,.46,.47,.47,.53,.51,.55,.54,.45,1.17,.45,.41,.53,.49,.49,.44,.42,.46,.48,.48,.48,.75,1.25,.5,.5,.53,.5,.46,.45,.48,1.29,.45,.46,.49,.45,.48,.54,.51,.53,.72,.6,.46,.38,1.3,.95,.57,.54,.49,.34,.42,.43,1,1.26,.62,.54,.33,1.19,.79,.51,.36,.41,.41,.42,.43,.54,1.22,.35,.43,.52,.5,.53,.53,.52,.5,.44,.46,.45,1.04,1.21,.55,.44,.39,.43,.49,.47,.52,.51,.54,.53,.56,.5,.53,.54,.49,1.25,1.22,.39,.51,.95,1.23,.4,.42,.48,.46,.4,1.24,.94,.52,.51,.58,.59,.49,.6,.45,1.01,1.19,.48,.32,.47,.54,.91,1.23,.57,.53,.69,.74,.66,.58,.75,1.18,.55,.47,.54,.42,.39,.6,.57,.55,.57,.58,.6,1.2,1.15,.58,.55,.4,.43,.48,.52,.51,1.2,1.13,.49,.43,.43,.48,.48,.52,.38,.44,.52,.54,.54,.77,.88,.65,.87,1.29,1.06,.54,.54,.4,.34,.43,.37,.32,.55,.66,.6,.73,1.15,1.15,.57,.46,.48,.34,.38,.44,.47,1.26,.6,.53,.51,1.19,.58,.47,.4,.43,.39,.4,.44,.92,1.19,.5,.45,.41,.34,.4,.44,.47,.52,.46,.42,.54,1.1,1.15,.5,.52,.41,.4,.37,.43,.39,.45,.45,.45,.39,.42,.43,.42,.41,1.09,1.3,.36,.47,.41,1.16,.66,.43,.55,.52,.5,1.29,1.2,.35,.49,.44,.49,.4,.47,.37,1.12,.59,.48,.43,.4,.44,1.2,1.13,.43,.4,.4,.43,.43,.4,.92,1.26,.41,.44,.42,1.06,.77,.5,.45,.48,.46,.53,.54,.53,.5,.48,.5,.56,1.23,.85,.61,.43,.44,.52,.49,.43,.4,.4,.42,.42,.46,1.26,.4,.38,.41,.38,.37,.39,.4,1.17,1.22,.39,.37,.34,.33,.54,.62,.6,.64,.66,.54,.54,.92,1.28,.46,.45,.61,.58,.47,.43,.66,1.29,.46,.49,.48,1.25,1.1,.43,.4,.6,.37,.35,.34,.54,1.24,.51,.45,.41,.51,.55,.57,.59,.61,.62,.61,.59,.56,1.26,.59,.52,.5,.46,.45,.4,.45,.38,.38,.4,.43,.42,.4,.4,.34,.63,1.31,.41,.37,.63,1.19,.76,.45,.44,.44,.45,1.24,1.15,.31,.33,.42,.42,.46,.57,.49,1.05,.76,.35,.34,.34,.4,1.26,1.22,.43,.43,.42,.87,.89,.8,.68,1.15,.46,.49,.42,1.18,.92,.54,.54,.42,.42,.43,.46,.45,1.2,.42,.38,.25,.48,.51,.5,.47,.33,.57,.72,.65,.76,1.27,.44,.46,.48,.35,.28,.31,.26,.53,.64,.53,.53,.88,1.31,.44,.38,.38,.51,.54,.44,.44,.57,.59,.63,.53,.78,.79,.84,.9,1.22,1.1,.62,.44,.36,.47,.52,.47,.49,.59,.66,.67,.64,.61,.93,.89,.91,.76,1.17,.42,.42,.36,.37,.32,.33,.36,.4,.37,.33,.35,.36,1.18,.43,.42,.31,.38,.34,.35,.34,.4,.33,.43,.36,.54,.35,.35,.32,.45,1.14,.32,.32,.29,1.12,.82,.33,.28,.45,.44,1.12,1.16,.33,.4,.38,.44,.59,1.2,.52,.44,.57,.42,.41,.47,.47,.64,.6,.47,.38,.29,.43,.45,.44,.45,1.11,.95,.41,.38,.45,1.08,.47,.4,.29,.33,.32,.33,.3,.45,.41,.37,.35,.98,1.2,.58,.37,.39,.34,.31,.27,.38,.39,.33,.33,.27,.54,.44,.41,.42,1.24,1.18,.33,.33,.44,1.11,.49,.35,.27,.37,.33,.33,.33,.51,.44,.49,.44,.71,1.23,.57,.58,.49,.36,.32,.37,.38,1.2,1.05,.41,.42,.89,1.13,.45,.46,.37,.35,.34,.28,.37,1.2,.46,.4,.37,.31,.43,.41,.42,.39,.53,.33,.31,.31,1.11,.87,.37,.39,.45,.36,.46,.47,.51,.42,.42,.39,.58,.48,.53,.52,.5,1.2,.8,.51,.55,1.02,1.01,.44,.29,.49,.45,.78,1.06,.41,.41,.43,.36,.29,1.11,1.15,.38,.34,.3,.43,.43,.41,.99,1.14,.47,.41,.31,.49,.54,.46,.45,1.25,.98,.43,.4,.36,.28,.4,.42,.48,.37,.42,.44,.45,1.18,.81,.21,.23,.34,.54,.57,.5,.5,.36,.42,.43,.41,.41,.45,.42,.4,1.19,.27,.45,.45,.5,.63,.96,.76,.8,1.25,.65,.55,.62,.59,.47,.43,.44,.4,.41,.35,.31,.42,1.18,.67,.49,.47,.55,.58,.56,.46,.72,1.16,.52,.4,.37,.59,.61,.62,.6,.57,.44,.42,.3,1.06,1.13,.33,.39,.39,.41,.4,.4,.63,.56,.53,.42,.4,1.16,.97,.28,.23,.4,.42,.42,.46,.63,.63,.49,.49,.4,.54,.34,.33,.27,1.14,.7,.38,.38,.95,1.02,.39,.28,.24,.37,.36,1.15,.45,.49,.43,.44,.42,1.16,1.06,.55,.57,.31,.28,.23,.23,.37,.37,.45,.36,.34,.54,.4,.39,.39,1.13,1.24,.42,.37,.4,1.11,.61,.42,.32,.48,.52,.47,.44,.53,.43,.45,.42,.55,1.18,.49,.44,.42,.55,.35,.35,.29,.36,.24,.3,.3,.58,.49,.42,.41,1.04,1.27,.37,.48,.39,1.09,.86,.33,.27,.38,.37,.32,.31,.41,.39,.35,.32,.44,1.26,.58,.44,.49,.45,.44,.42,.37,1.14,1.19,.45,.46,.52,1.2,.47,.35,.51,.54,.45,.37,.36,1.07,1.16,.3,.38,.54,.56,.46,.48,.43,.52,.46,.5,.43,1.25,1.25,.46,.45,.32,.31,.36,.37,.42,.39,.45,.44,.35,.53,.37,.36,.31,1.24,1.04,.46,.5,.88,1.08,.46,.36,.34,.38,.41,1.16,.39,.46,.41,.36,.35,1.12,1.21,.42,.3,.38,.35,.26,.27,.26,1.19,.85,.26,.16,1,1.09,.37,.37,.31,.5,.46,.5,.47,1.21,.62,.25,.29,.23,.21,.15,.15,.68,1.2,.37,.49,.41,.32,.39,.39,.32,.3,.31,.32,.38,1.26,1.09,.4,.42,.31,.36,.53,.57,.55,.45,.41,.45,.4,1.17,1.1,.3,.4,.37,.38,.43,.4,.39,.37,.57,.46,.5,.38,.45,.5,.46,1.03,.76,.49,.46,.57,.56,.56,.62,.62,.56,.62,.6,.53,.58,.93,1.06,.56,1,.86,.58,.49,.44,.38,.36,.39,.4,.51,.52,.52,.52,1.19,1.12,.48,.35,.35,.41,.35,.36,.42,1.21,.48,.48,.41,.51,.32,.36,.34,1.06,1.19,.37,.36,.52,.36,.2,.25,.43,1.18,.78,.36,.45,.58,.37,.38,.43,1.02,1.17,.5,.46,.35,.38,.54,.42,.36,1.22,1.03,.37,.36,.43,.39,.43,.42,.38,1.17,.5,.44,.44,1.08,.79,.36,.4,.44,.42,.4,.4,.92,1.22,.56,.57,.45,1.11,.63,.43,.35,.48,.46,.31,.3,.44,.29,.3,.31,.6,.62,.47,.47,.44,1.24,.84,.42,.48,.55,.39,.41,.38,.82,1.23,.4,.38,.37,.44,.36,.41,.32,1.23,.7,.51,.47,.34,.43,.38,.33,.81,1.23,.42,.42,.41,.5,.51,.46,.54,.48,.38,.3,.29,1.08,1.29,.53,.55,.57,.51,.44,.46,.44,1.19,.91,.39,.33,.65,1.06,.54,.42,.3,.4,.43,.45,.46,1.21,.89,.43,.39,.49,.53,.52,.54,.76,1.19,.52,.53,.43,.44,.39,.36,.38,1.16,1.22,.33,.2,.38,.38,.36,.38,.58,1.17,.45,.54,.53,.48,.24,.3,.31,1.13,1.22,.49,.47,.33,.44,.49,.49,.5,1.15,.54,.53,.43,1.1,.85,.2,.32,.34,.41,.38,.37,.44,.3,.27,.16,.22,1.21,.59,.34,.56,.34,.34,.38,.28,1.23,1.23,.4,.59,.44,1.18,.54,.55,.42,.44,.46,.61,.63,.62,1.07,.48,.45,.52,.39,.54,.52,.47,.41,.4,.34,.38,.85,.88,.63,.69,.88,.59,.41,.51,.4,.58,.48,.51,.43,.71,.61,.63,.64,.5,.52,.53,.43,.75,1.01,.35,.36,.35,.38,.34,.37,.36,.51,.49,.41,.38,.73,1.02,.45,.29,.28,.38,.41,.38,.43,1.16,.72,.4,.44,.49,.46,.33,.28,.26,1.1,.34,.37,.28,.42,.33,.24,.25,1.12,1.06,.27,.31,.38,.37,.45,.48,.54,1.21,.51,.41,.39,.37,.25,.23,.23,1.06,1.12,.42,.29,.23,.28,.29,.32,.36,1.17,.49,.37,.4,.36,.33,.35,.32,1.13,1.14,.38,.42,.31,.39,.39,.38,.34,1.1,.8,.35,.42,.36,.35,.27,.28,.56,1.09,.43,.29,.27,.38,.38,.38,.33,1.02,.93,.43,.3,.31,.35,.35,.34,.33,1.13,.54,.32,.28,.39,.32,.4,.37,1.16,1.2,.42,.35,.3,.42,.4,.41,.4,1.18,.5,.35,.4,.35,.4,.41,.4,.69,1.1,.45,1.13,.33,.36,.37,.45,.39,1.18,.69,.55,.53,.38,.52,.42,.39,.48,1.12,.38,.28,.24,.4,.3,.26,.27,1.08,1.01,.4,.39,.46,.44,.35,.34,.32,1.1,.37,.29,.21,.37,.33,.37,.31,.92,1.15,.35,.36,.32,.41,.37,.33,.28,.44,.44,1.03,.93,.24,.35,.29,.29,.63,1.09,.41,.35,.36,.72,.82,.43,.73,1.04,.5,.34,.27,.24,.25,.29,.23,.28,.28,.23,.13,.18,1.06,.58,.27,.29,.3,.32,.33,.36,.32,.44,.44,.41,.43,.48,.45,.45,.39,1.06,.39,.42,.4,.34,.36,.26,.27,.37,.94,.44,.25,.26,.33,.42,.46,.46,.32,.32,.4,.39,.49,.66,.85,.77,.95,1.32,.28,.6,.55,.43,.52,.45,.48,.45,.57,.51,.44,.41,.59,.52,.43,.41,.34,.1,.02,.01,.01,.01,.01,.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],z3=document.getElementById("load"),k3=document.getElementById("load-progress"),vf=document.getElementById("load-title"),G3=document.getElementById("load-count"),yf=document.getElementById("load-hint"),Sf=new Map(q0.map(n=>[n.url,0])),af=q0.reduce((n,e)=>n+e.size,0),of=n=>(n/1e6).toFixed(1),Pc=!1;function Lc(){Pc=!1;let n=[...Sf.values()].reduce((t,i)=>t+i,0),e=Math.min(100,Math.floor(n/af*100));k3.value=e,G3.textContent=e+"%",yf.textContent=of(n)+" / "+of(af)+" MB"}function lf(n,e){Sf.set(n.url,Math.min(e,n.size)),Pc||(Pc=!0,requestAnimationFrame(Lc))}function V3(){z3.dataset.failed="true",vf.textContent="\u8FDE\u63A5\u4E2D\u65AD",yf.textContent="\u90E8\u5206\u8D44\u6E90\u6682\u65F6\u65E0\u6CD5\u4E0B\u8F7D\uFF0C\u8BF7\u91CD\u8BD5\u3002",document.getElementById("load-retry").hidden=!1}async function H3(n){for(let e=0;e<3;e++){let t=new AbortController,i,s=()=>{clearTimeout(i),i=setTimeout(()=>t.abort(),18e3)};try{s();let r=await fetch(n.url,{signal:t.signal});if(!r.ok||!r.body)throw Error("HTTP "+r.status);let a=r.body.getReader(),o=[],c=0;for(s();;){let{done:l,value:h}=await a.read();if(l)break;o.push(h),c+=h.byteLength,lf(n,c),s()}if(c!==n.size)throw Error("\u6587\u4EF6\u63A5\u6536\u4E0D\u5B8C\u6574");return new Blob(o,{type:n.type})}catch(r){if(t.abort(),lf(n,0),e===2)throw Error("\u4E0B\u8F7D\u5931\u8D25 "+n.url,{cause:r})}finally{clearTimeout(i)}}}async function W3(){Lc();let n=0,e=[];async function t(){for(;n<q0.length;){let i=q0[n++],s=await H3(i);if(i.image){let r=new Image,a=URL.createObjectURL(s);r.src=a;try{await r.decode(),bf(i.image,r)}finally{URL.revokeObjectURL(a)}}else e[i.part]=s}}await Promise.all(Array.from({length:5},t)),Lc(),vf.textContent="\u6B63\u5728\u521D\u59CB\u5316\u6E38\u620F",wt.src=URL.createObjectURL(new Blob(e,{type:"audio/mpeg"})),await new Promise((i,s)=>{if(wt.readyState>=1){i();return}let r=setTimeout(()=>s(Error("\u97F3\u4E50\u521D\u59CB\u5316\u8D85\u65F6")),12e3);wt.addEventListener("loadedmetadata",()=>{clearTimeout(r),i()},{once:!0}),wt.addEventListener("error",()=>{clearTimeout(r),s(Error("\u97F3\u4E50\u89E3\u7801\u5931\u8D25"))},{once:!0})})}var st=n=>document.getElementById(n),Ui=st("game"),Ts=st("world"),X3=st("hud"),M=X3.getContext("2d"),wt=st("song"),Ur=st("menu"),he=Math.PI,qn=2*he,{cos:Te,sin:F,abs:at,min:dt,max:je,sqrt:qv,hypot:$t,floor:Ct,round:tn,atan2:bn}=Math,ie=(n,e=0,t=1)=>dt(t,je(e,n)),Xe=(n,e,t)=>n+(e-n)*ie(t),se=n=>ie(n)**2*(3-2*ie(n)),Ue=(n,e)=>(n%e+e)%e,oe=n=>Ue(F(n*53.23+12.31)*52341.43,1),Pt=3/7,Ve=n=>.546+8*n*Pt,Fa=n=>(n-.546)/Pt/8,Fi=n=>[Ct(n/60),Ct(n%60)].map(e=>String(e).padStart(2,0)).join(":"),we="#68eeff",rt="#ffdf56",Ee="#f3f9ff",ln="#ff515e",Sn="#061322",Yn={},Mf={},kr=new br,Yc=new An(42,16/9,1,1500),Zc=135/Math.tan(21*he/180);Yc.position.z=Zc;var Wt,Dc;Ts.getContext("webgl2",{alpha:!1,antialias:!1})?(Wt=new B0({canvas:Ts,antialias:!1,alpha:!1}),Wt.setSize(1280,720,!1),Wt.setClearColor(264980)):(Ts.width=960,Ts.height=540,Dc=Ts.getContext("2d"),Dc.scale(2,2));var Fr=new _s(1,1),G0=[],Dr=[];function bf(n,e){if(Yn[n]=e,Wt){let t=Mf[n]=new vn(e);t.colorSpace=En,t.magFilter=Zt,t.minFilter=on,t.generateMipmaps=!1,t.needsUpdate=!0}}function Nn(n,e,t,i,s,r,a=!1){let o=Yn[e],c=tn(o.width*t),l=tn(o.height*i),h=tn(o.width*s),f=tn(o.height*r),u=document.createElement("canvas");u.width=h,u.height=f;let d=u.getContext("2d");if(d.drawImage(o,c,l,h,f,0,0,h,f),a){let p=d.getImageData(0,0,h,f).data,_=h,m=0,g=f,S=0;for(let C=0;C<f;C++)for(let T=0;T<h;T++)p[(C*h+T)*4+3]>80&&(_=dt(_,T),m=je(m,T),g=dt(g,C),S=je(S,C));if(_<m&&g<S){let C=document.createElement("canvas");C.width=m-_+1,C.height=S-g+1,C.getContext("2d").drawImage(u,-_,-g),u=C}}bf(n,u)}function Jt(n,e,t,i,s=0,r=1,a=0,o=!1,c=1,l=0){!Yn[n]||r<=0||(s||(s=i*Yn[n].height/Yn[n].width),Dr.push({id:n,x:e,y:t,w:i,h:s,a:ie(r),angle:a,mirror:o,light:c,z:l}))}function Nc(n,e=1,t=0,i=0,s=1,r=1){let a=Yn[n],o=je(480,270*a.width/a.height)*e;Jt(n,240+t,135+i,o,0,s,0,!1,r,-42)}function Vn(n,e,t,i,s=1,r=0,a=!1,o=1){let c=Yn["s"+n];Jt("s"+n,e,t,i*c.width/c.height,i,s,r,a,o,8)}var La=new Ln,q3=new ft,Y0,Jc,Uc=0,Fc=0,Oc=[];function cf(n){if(!Wt)return;let e=new ua(Fr,new Xs({depthTest:!1,depthWrite:!1,transparent:!0}),n);return e.frustumCulled=!1,e.instanceMatrix.setUsage(N0),e.renderOrder=n,e.material.opacity=n===800?.41:.93,kr.add(e),e}function ai(n,e,t,i,s,r=1,a=0,o=!1,c=0){if(n<-30||n>510||e<-30||e>300)return;if(!Wt){Oc.push({x:n,y:e,w:t,h:i,color:s,alpha:r,angle:a});return}let l=o?Y0:Jc,h=o?Uc++:Fc++;if(h>=l.instanceMatrix.count)return;let f=1-c/Zc;La.position.set((n-240)*f,(135-e)*f,c),La.rotation.z=-a,La.scale.set(t*f,i*f,1),La.updateMatrix(),l.setMatrixAt(h,La.matrix),l.setColorAt(h,q3.set(s).multiplyScalar(r*r))}function Hn(n,e=1,t=!1){for(let i=0;i<tn(530*e);i++){let s=oe(i+29),r=Ue(oe(i)*320+n*(t?-1:1)*(132+s*214),320)-22,a=Ue(oe(i+231)*530-r*.31,530)-20;ai(a,r,.23+s*.32,1+s*7,"#8ec7e3",.44+.5*s,.3,!0,s*114-50)}}function Tf(){if(I2(),Wt){for(let n=0;n<Dr.length;n++){let{id:e,x:t,y:i,w:s,h:r,a,angle:o,mirror:c,light:l,z:h}=Dr[n],f=G0[n];f||(f=G0[n]=new fn(Fr,new Xs({transparent:!0,depthTest:!1,depthWrite:!1,side:ti,forceSinglePass:!0})),f.renderOrder=n,kr.add(f)),f.visible=!0,f.material.map=Mf[e],f.material.opacity=ie(a),f.material.color.setScalar(l*l);let u=1-h/Zc;f.position.set((t-240)*u,(135-i)*u,h),f.scale.set(s*u*(c?-1:1),r*u,1),f.rotation.z=-o}for(let n=Dr.length;n<G0.length;n++)G0[n].visible=!1;for(let n of[Y0,Jc])n.count=dt(n===Y0?Uc:Fc,n.instanceMatrix.count),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0);Wc?Wc():Wt.render(kr,Yc)}else{let n=Dc;n.fillStyle="#040b14",n.fillRect(0,0,480,270);for(let{id:e,x:t,y:i,w:s,h:r,a,angle:o,mirror:c,light:l}of Dr)n.save(),n.translate(t,i),n.rotate(o),c&&n.scale(-1,1),n.globalAlpha=a*dt(1,l),n.drawImage(Yn[e],-s/2,-r/2,s,r),n.restore();for(let e of Oc)n.save(),n.translate(e.x,e.y),n.rotate(e.angle),n.globalAlpha=e.alpha,n.fillStyle=e.color,n.fillRect(0,0,e.w,e.h),n.restore()}Oc.length=Uc=Fc=Dr.length=0}function Ge(n,e,t,i,s,r=1){M.globalAlpha=ie(r),M.fillStyle=s,M.fillRect(n,e,t,i),M.globalAlpha=1}function Re(n,e,t,i,s,r=1,a=1,o=[]){M.beginPath(),M.globalAlpha=ie(a),M.strokeStyle=s,M.lineWidth=r,M.setLineDash(o),M.moveTo(n,e),M.lineTo(t,i),M.stroke(),M.setLineDash([]),M.globalAlpha=1}function it(n,e,t,i,s=0,r=1){t<=0||(M.beginPath(),M.arc(n,e,t,0,qn),M.globalAlpha=ie(r),s?(M.lineWidth=s,M.strokeStyle=i,M.stroke()):(M.fillStyle=i,M.fill()),M.globalAlpha=1)}function yt(n,e,t,i=6,s=Ee,r="left",a=1,o=700){M.font=o+" "+i+'px "Microsoft YaHei",sans-serif',M.textAlign=r,M.textBaseline="middle",M.globalAlpha=ie(a),M.lineJoin="round",M.strokeStyle="#020b18b0",M.lineWidth=.8,M.strokeText(n,e,t),M.fillStyle=s,M.fillText(n,e,t),M.globalAlpha=1}function Es(n,e,t,i,s=Ee,r=1){for(let a of[-1,1])for(let o of[-1,1]){let c=n+a*t/2,l=e+o*i/2;Re(c,l,c-a*7,l,s,1.1,r),Re(c,l,c,l-o*6,s,1.1,r)}}function Xt(n,e,t,i,s=1){let r=M.createRadialGradient(n,e,0,n,e,t);r.addColorStop(0,i),r.addColorStop(1,i+"00"),Ge(n-t,e-t,t*2,t*2,r,s)}function li(n,e,t,i,s=50){for(let r=0;r<t;r++){let a=Math.random()*qn,o=s*(.3+Math.random());Or.push({x:n,y:e,vx:Te(a)*o,vy:F(a)*o,life:.15+Math.random()*.38,color:i})}}var Vt,ts;function Ef(){if(!Vt||ts)return;let n=Vt.sampleRate*4,e=Vt.createBuffer(2,n,Vt.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s),a=0;for(let o=0;o<n;o++)a=.86*a+.14*(Math.random()*2-1),r[o]=a}let t=Vt.createBufferSource(),i=Vt.createBiquadFilter();t.buffer=e,t.loop=!0,i.type="highpass",i.frequency.value=530,ts=Vt.createGain(),ts.gain.value=0,t.connect(i),i.connect(ts),ts.connect(Vt.destination),t.start()}function j0(n){if(!ts)return;let e=n<Ve(32)?1:n<Ve(40)?0:n<Ve(124)?.72:n<Ve(126)?0:n<Ve(136)?1.15:n<Ve(144)?1.32:0,t=pt==="play"&&!wt.paused?wt.volume*e*.064:0;ts.last!==t&&(ts.gain.setTargetAtTime(t,Vt.currentTime,t?.14:.028),ts.last=t)}function Mn(n,e,t,i=.04,s="sine"){if(ss||!Vt||wt.volume===0)return;let r=Vt.createOscillator(),a=Vt.createGain(),o=Vt.currentTime;r.type=s,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,o+t),a.gain.value=i*wt.volume,a.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(a),a.connect(Vt.destination),r.start(),r.stop(o+t)}var pt="home",cn=1,Rs=0,el=[],O,pn={},Or=[],Ht=[],Oi=[],Bi=[],xi=[],Pi=[],Nt=0,B=-2,Oa=-1,Ut="",Br=0,vi=0,$c=0,Kc=0,In,_i,Di=!1,tr,is,qe=!1,si={x:0,y:0},Qc=matchMedia("(pointer:coarse)").matches,Ha=["\u5267\u60C5","\u66B4\u96E8","\u7EDD\u5883"],Af=[0,8,16,24,32,40,48,56,64,72,80,88,92,96,100,108,112,116],wf=()=>[8,5,3][cn],zi=()=>cn===0,Y3={A1:"\u8F66\u7A97\u96E8",A2:"\u56DE\u62E8",A3:"\u5168\u7EBF\u505C\u8FD0",B1:"\u672B\u73ED\u5FEB\u8F66",B2:"\u6298\u8FD4\u7968",B3:"\u649E\u788E\u5012\u5F71",B4:"\u8DD1\u8FC7\u4E09\u6761\u8857",C1:"\u808B\u95F4",C2:"\u9519\u95E8",C3:"\u65E7\u822A\u7EBF",C4:"\u62B1\u7D27"},tl=[[0,"\u5E8F\u5E55 \xB7 \u7B2C\u4E03\u7AD9"],[3,"\u2160\u3000\u5979\u7684\u96E8"],[32,"\u5E7F\u64AD \xB7 \u65E0\u4EBA\u63A5\u542C"],[39,"\u2161\u3000\u4E24\u4E2A\u4EBA\u7684\u66B4\u96E8"],[88,"\u5D29\u6E83 \xB7 \u63A5\u4F4F"],[92,"\u2162\u3000\u5F52\u9E20"],[115,"\u6700\u540E\u4E00\u6B21\u547C\u5438"],[124,"\u7EC8\u5E55 \xB7 \u96E8\u505C\u4E4B\u540E"]];function Z3(){try{let n=JSON.parse(localStorage.getItem("rain-vii-02"));n&&(Br=Af.includes(n.cp)?n.cp:0,cn=ie(n.diff??1,0,2),qe=!!n.low,wt.volume=n.vol??.7)}catch{}}function Xr(){try{localStorage.setItem("rain-vii-02",JSON.stringify({cp:Br,diff:cn,vol:wt.volume,low:qe}))}catch{}}function Ps(n){Rs=Ue(n,el.length),[...Ur.querySelectorAll("button")].forEach((e,t)=>e.classList.toggle("sel",t===Rs))}function qr(n,e,t,i="",s="\u7B2C\u4E03\u7AD9\u3000/\u3000\u65E0\u4EBA\u63A5\u542C",r=0){wt.pause(),pt=n,Us(eh()),j0(0),st("tools").classList.remove("cinema"),Li=null,pn={},si.x=si.y=0,st("knob").style.transform="",st("pause").hidden=st("touch").hidden=!0,el=t,Ur.className=n==="home"?"":"veil",Ur.innerHTML='<div class="label"><strong>VII</strong>'+s+"</div>"+(n==="home"?'<h1>\u96E8\u505C\u4EE5\u524D</h1><p class="sub">\u7B2C\u4E03\u7AD9\uFF0C\u65E0\u4EBA\u63A5\u542C</p>':"<h2>"+e+"</h2>")+'<div class="items">'+t.map(a=>"<button><span>"+a[0]+"</span><i>"+a[1]+"</i></button>").join("")+"</div>"+(i?'<aside class="note">'+i+"</aside>":"")+'<div class="bottom"><span>\u65B9\u5411\u952E\u9009\u62E9\u3000/\u3000\u56DE\u8F66\u786E\u8BA4\u3000\u3000\xB7\u3000\u3000\u652F\u6301\u624B\u67C4\u4E0E\u89E6\u63A7</span><span>\u6D45\u6C34 ShallowEnd\u3000\u300A\u5C0F\u9E20\u300B\u3000\u300010\u203238\u2033</span></div>',[...Ur.querySelectorAll("button")].forEach((a,o)=>{a.onpointermove=()=>Ps(o),a.onclick=()=>jc(o)}),Ps(r)}function jc(n=Rs){!Vt&&window.AudioContext&&(Vt=new AudioContext),Vt?.state==="suspended"&&Vt.resume(),Ef(),Mn(500,760,.09),el[n]?.[2]()}function Ns(n=0){let e=[["\u5F00\u59CB\u65C5\u7A0B","START  \u2197",()=>rs(0)],["\u7AE0\u8282\u9009\u62E9","01 \u2014 08",()=>Cf()],["\u96BE\u5EA6\u3000"+Ha[cn],"\u25C0  \u25B6",()=>{cn=(cn+1)%3,Xr(),Ns(2)}],["\u64CD\u4F5C\u8BF4\u660E","GUIDE",Df]];Br>0&&e.push(["\u8BFB\u53D6\u65AD\u70B9",Fi(Ve(Br)),()=>rs(Br)]),qr("home","",e,"","\u6D04 \u6C5F \u5E02\u3000/\u3000\u66B4\u96E8\u91CD\u5236\u7248",n)}function Cf(){qr("chapters","\u6CBF\u7EBF\u76F4\u8FBE",[...tl.map(([n,e])=>[e,Fi(n?Ve(n):0),()=>rs(n)]),["\u8FD4\u56DE","ESC",()=>Ns(1)]],"<h3>\u9009\u62E9\u4EFB\u610F\u4E00\u7AD9</h3><p>\u9009\u6BB5\u4ECE\u5BF9\u5E94\u7684\u539F\u66F2\u65F6\u95F4\u5F00\u59CB\uFF0C\u4E00\u76F4\u64AD\u653E\u5230\u7ED3\u5C40\u3002\u5B8C\u6574\u65C5\u7A0B\u7EA6\u5341\u5206\u949F\u3002</p><p>\u9996\u6B21\u4F53\u9A8C\u5EFA\u8BAE\u4ECE\u5E8F\u5E55\u5F00\u59CB\u3002\u5267\u60C5\u6A21\u5F0F\u8017\u5C3D\u751F\u547D\u65F6\u4F1A\u81EA\u52A8\u6062\u590D\u3002</p>","\u7EBF\u8DEF\u56FE\u3000/\u3000"+Ha[cn])}var kt=st("timeline"),Bc=st("rail"),Xn=null,ss=!1,hf=-1,ri=()=>Number.isFinite(wt.duration)&&wt.duration>0?wt.duration:638,Ic=tl.map(([n,e])=>[n?Ve(n):0,e]).concat([[Ve(128),"\u7EC8\u5E55 \xB7 \u5347\u7A7A"],[Ve(136),"\u7EC8\u5E55 \xB7 \u89E3\u4F53"],[Ve(144),"\u7EC8\u5E55 \xB7 \u4E91\u5F00"],[Ve(161),"\u7EC8\u5E55 \xB7 \u96E8\u505C\u4E4B\u540E"]]);function Rf(n){if(oi(n))return Yf;if(n>=Ve(3)&&n<28)return"\u6797\u9701 \xB7 \u62AC\u5934";if(kc(n))return nh[kc(n)];if(n>=Ve(100)&&n<Ve(104))return"\u5F52\u9E20 \xB7 \u4E09\u8FDE\u7FBD";if(n>=313&&n<315)return"\u5F52\u9E20 \xB7 \u5C55\u76FE";if(n>=553&&n<Ve(184))return"\u7EC8\u5E55 \xB7 \u5236\u4F5C\u4EBA\u5458";let e=Ic.length-1;for(;e>0&&Ic[e][0]>n;)e--;return Ic[e][1]}function eh(){return pt==="finish"?ri():["play","pause","lost"].includes(pt)?Nt:0}function Us(n){let e=ri(),t=n>=e?tn(e):Ct(n);kt.style.setProperty("--at",100*ie(n/e)+"%"),t!==hf&&(hf=t,st("elapsed").textContent=Fi(t),kt.setAttribute("aria-valuenow",t),kt.setAttribute("aria-valuetext",Fi(t)+" "+Rf(n)))}var If=[28,253,275,315,344,373,553];function J3(){for(let n of If){let e=document.createElement("i");e.style.cssText="left:"+100*n/ri()+"%;background:#ff9165;width:.44cqw;height:.44cqw",Bc.insertBefore(e,st("grip"))}for(let[n,e]of tl.slice(1)){let t=document.createElement("i");t.style.left=Ve(n)/ri()*100+"%",Bc.insertBefore(t,st("grip"))}kt.hidden=!1,Us(0)}function nl(n){let e=Bc.getBoundingClientRect(),t=ie((n.clientX-e.left)/e.width)*ri();for(let s of If)if(at(s-t)<.54)return s;let i=tl.find(([s])=>s>0&&at(Ve(s)-t)<dt(.55,2*ri()/e.width));return i?Ve(i[0])+.001:t>=ri()-.01?ri():tn(10*t)/10}function th(n){kt.style.setProperty("--peek",100*n/ri()+"%"),st("tipTime").textContent=Fi(n===ri()?tn(n):n),st("tipName").textContent=Rf(n)}function Pf(n,e=pt==="pause"){n=ie(n,0,ri()-.08),!Vt&&window.AudioContext&&(Vt=new AudioContext),Vt?.state==="suspended"&&Vt.resume(),Ef(),wt.pause(),j0(n),Ur.innerHTML="",Li=null,si.x=si.y=0,st("knob").style.transform="";let t=je(0,Ct(Fa(n))),i=t>=125?t:je(0,t-2);ss=!0;try{for(pt="play",Nf(i,!1),O.inv=20;Nt+1e-7<n;){let s=dt(.01,n-Nt);Nt+=s,Qf(Nt,s)}Nt=n,vi=Kc=t,O.inv=1.6,At=0,t===123&&n>Ve(124)-1.5&&(O.x=300,O.y=135)}finally{ss=!1}wt.currentTime=n,od(n),Us(n),e?Gi():sl()}kt.onpointerenter=n=>{!Xn&&n.pointerType!=="touch"&&(th(nl(n)),kt.classList.add("over"))};kt.onpointerleave=()=>kt.classList.remove("over");kt.onpointerdown=n=>{if(n.stopPropagation(),Xn||n.button!==0)return;n.preventDefault(),Xn={id:n.pointerId,mode:pt},kt.setPointerCapture(n.pointerId),kt.classList.add("drag"),wt.pause(),j0(Nt);let e=nl(n);Us(e),th(e)};kt.onpointermove=n=>{if(n.stopPropagation(),Xn&&Xn.id!==n.pointerId)return;let e=nl(n);th(e),Xn?Us(e):n.pointerType!=="touch"&&kt.classList.add("over")};function il(n,e=!1){if(!Xn||n&&n.pointerId!==Xn.id)return;let t=Xn;if(Xn=null,kt.classList.remove("drag","over"),kt.hasPointerCapture(t.id)&&kt.releasePointerCapture(t.id),e){Us(eh()),pt==="play"&&Gi();return}Pf(nl(n),t.mode==="pause")}kt.onpointerup=n=>il(n);kt.onpointercancel=kt.onlostpointercapture=n=>il(n,!0);window.addEventListener("blur",()=>il(null,!0));document.addEventListener("visibilitychange",()=>{document.hidden&&il(null,!0)});function $3(n){if(Xn)return!0;let e=n.code,t=n.target===kt;if(e==="BracketLeft"||e==="BracketRight"||t&&["ArrowLeft","ArrowRight","Home","End"].includes(e)){if(!n.repeat){let i=e.endsWith("Left")?-1:1;Pf(e==="Home"?0:e==="End"?ri():eh()+i*(n.shiftKey?1:5))}return!0}return!!(t&&["Escape","Enter","Space"].includes(e)&&(kt.blur(),e==="Enter"))}var Lf="<h3>\u628A\u63A5\u5730\u7EBF\u9001\u5230\u98CE\u66B4\u4E2D\u5FC3</h3><p>\u91D1\u8272\u5F39\u5E55\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002Boss \u8840\u6761\u968F\u4E50\u66F2\u63A8\u8FDB\uFF0C\u53EA\u9700\u4E13\u5FC3\u8EB2\u907F\u3002\u53EA\u770B\u80F8\u524D\u7684<b>\u9EC4\u8272\u5706\u70B9</b>\uFF0C\u96E8\u8863\u64E6\u5230\u653B\u51FB\u4E0D\u53D7\u4F24\u3002</p><p><b>\u65B9\u5411\u952E / WASD</b>\u3000\u79FB\u52A8\u3000\u3000<b>Shift</b>\u3000\u6162\u901F<br><b>\u7A7A\u683C</b>\u3000\u77ED\u95EA\u3000\u3000<b>E</b>\u3000\u6EE1\u7535\u6E05\u5F39<br><b>Esc / P</b>\u3000\u6682\u505C\u4E0E\u91CD\u8BD5</p><p>\u62D6\u52A8\u5E95\u90E8\u8FDB\u5EA6\u6761\u53EF\u8DF3\u8F6C\u5E76\u91CD\u65B0\u8BA1\u5206\u3002\u6309 <b>[ ]</b> \u524D\u540E\u8DF3 5 \u79D2\uFF0C\u6309\u4F4F Shift \u5FAE\u8C03 1 \u79D2\u3002</p><p>\u624B\u67C4\u7528\u5DE6\u6447\u6746\u3001LT\u3001A\u3001X \u548C\u83DC\u5355\u952E\u3002\u89E6\u5C4F\u62D6\u52A8\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u64CD\u4F5C\u3002</p>";function Df(){qr("guide","\u9001\u7EBF\u5458\u624B\u518C",[["\u5F00\u59CB\u65C5\u7A0B","START",()=>rs(0)],["\u51CF\u5C11\u7279\u6548\u3000"+(qe?"\u5F00":"\u5173"),"FX",()=>{qe=!qe,Xr(),Df(),Ps(1)}],["\u8FD4\u56DE","ESC",()=>Ns(3)]],Lf+"<p>\u5267\u60C5\u81EA\u52A8\u7EED\u547D\uFF0C\u66B4\u96E8\u6709\u65AD\u70B9\uFF0C\u7EDD\u5883\u4EC5\u4E09\u683C\u751F\u547D\u4E14\u4E0D\u8865\u7ED9\u3002\u66F2\u4E2D\u542B\u4E00\u6BB5\u5371\u6025\u4E8B\u4EF6\u5E7F\u64AD\u91C7\u6837\u3002</p>")}function Gi(){pt==="play"&&qr("pause",B>=124?"\u7EC8\u5E55\u6682\u505C":"\u7EBF\u8DEF\u6682\u505C",[["\u7EE7\u7EED","ESC",sl],["\u91CD\u8BD5\u672C\u6BB5",Fi(vi?Ve(vi):0),()=>rs(vi,!0)],["\u51CF\u5C11\u7279\u6548\u3000"+(qe?"\u5F00":"\u5173"),"FX",()=>{qe=!qe,Xr(),pt="play",Gi(),Ps(2)}],["\u7AE0\u8282\u9009\u62E9","SELECT",Cf],["\u8FD4\u56DE\u6807\u9898","TITLE",()=>Ns()]],Lf,Fi(Nt)+"\u3000/\u3000"+Ha[cn])}function K3(){$c++,Mn(240,30,.75,.16);let n=[["\u65AD\u70B9\u91CD\u8BD5",Fi(vi?Ve(vi):0),()=>rs(vi,!0)],["\u5267\u60C5\u6A21\u5F0F\u7EE7\u7EED","ASSIST",()=>{cn=0,Xr(),rs(vi,!0)}],["\u8FD4\u56DE\u6807\u9898","TITLE",()=>Ns()]];qr("lost","\u7EBF\u8DEF\u4E2D\u65AD",n,"<h3>"+(oi(Nt)?Yf:nh[bt]||qc[B]?.[0])+"</h3><p>"+(oi(Nt)?"\u770B\u5230\u6797\u9701\u624B\u91CC\u7684\u4E1D\u7EBF\u7EF7\u7D27\uFF0C\u6CBF\u7740\u7BAD\u5934\u7684\u5782\u76F4\u65B9\u5411\u907F\u5F00\u3002\u6700\u540E\u4E00\u8F6E\u4F1A\u8FDE\u7EED\u8F6C\u5411\u3002":t2[bt]||(Wr(B)?"\u540C\u4E00\u7EC4\u7FBD\u5899\u4F1A\u5FEB\u901F\u63A0\u8FC7\u4E09\u6B21\u3002\u770B\u53F3\u4FA7\u7684\u6570\u5B57\u9884\u544A\uFF0C\u987A\u7740\u7F3A\u53E3\u505A\u5C0F\u5E45\u79FB\u52A8\u3002":B<40?"\u96E8\u67F1\u843D\u4E0B\u524D\uFF0C\u907F\u5F00\u6807\u4EAE\u7684\u5217\u3002\u7528 Shift \u5FAE\u79FB\uFF0C\u8BA9\u9EC4\u8272\u5706\u5FC3\u7A7F\u8FC7\u7F3A\u53E3\u3002":B<92?"\u7EA2\u7EBF\u9501\u5B9A\u540E\u5F80\u5782\u76F4\u65B9\u5411\u8EB2\u3002\u8DDF\u5728\u8BB8\u91CE\u8EAB\u540E\uFF0C\u521A\u88AB\u51B2\u6563\u7684\u96E8\u5E55\u6709\u4E00\u6BB5\u5B89\u5168\u65F6\u95F4\u3002":"\u767D\u8272\u53CC\u6846\u91CC\u662F\u5B89\u5168\u533A\u3002\u95ED\u7FFC\u65F6\u8FDE\u7EED\u79FB\u52A8\uFF0C\u7559\u8DB3\u63D0\u524D\u91CF\u3002\u6700\u540E\u98DE\u5165\u63A5\u5730\u6846\u3002"))+"</p>",Fi(Nt)+"\u3000/\u3000"+Ha[cn])}function Q3(){qr("finish","\u7B2C\u4E03\u7AD9\uFF0C\u5DF2\u9001\u8FBE",[["\u518D\u8D70\u4E00\u6B21","REPLAY",()=>rs(0)],["\u91CD\u770B\u7EC8\u5E55","ENDING",()=>rs(124)],["\u56DE\u5230\u6807\u9898","TITLE",()=>Ns()]],"<h3>\u6D04\u6C5F \xB7 \u96E8\u505C\u540E\u7684\u7B2C\u4E00\u665A</h3><p>\u300C\u4E70\u4E86\u4E24\u4E2A\uFF0C\u70ED\u7684\u90A3\u4E2A\u5F52\u4F60\u3002\u300D<br>\u300C\u4E24\u4E2A\u90FD\u662F\u70ED\u7684\u3002\u300D</p><p>\u2014\u2014 \u7B2C\u4E03\u7AD9\u7684\u6700\u540E\u4E00\u6BB5\u7535\u8BDD\u7559\u8A00</p>"+(Kc<124?"<p>\u64E6\u5F39 "+tr.graze+"\u3000/\u3000\u53D7\u51FB "+tr.hits+"\u3000/\u3000\u91CD\u8BD5 "+$c+"</p>":""),"\u4FE1\u53F7\u6062\u590D\u3000/\u3000"+Ha[cn])}function sl(){Ur.innerHTML="",pt="play",st("tools").classList.toggle("cinema",Nt>=Ve(124)),st("pause").hidden=!1,st("touch").hidden=!Qc||Nt>=Ve(124),wt.play().catch(n=>{n.name!=="AbortError"&&pt==="play"&&Gi()})}function Nf(n,e){i2(),k2(),Zf(),e||(Kc=n,tr={hits:0,graze:0},$c=0),vi=n,za=-1,At=0,Gr=0,Vr=0,qf=-90,Di=!1,ws=null,Nt=n?Ve(n):0,B=-2,Oa=-1,Or=[],Ht=[],Oi=[],xi=[],Bi=[],Pi=[],pn={},O={x:n>=92?210:112,y:135,hp:wf(),energy:0,inv:1,cd:0,dash:0,dx:0,dy:0,hurt:0,shock:0,clear:0,facing:1,moving:!1,slow:!1},Xf(je(0,n))}function rs(n,e=!1){Nf(n,e),wt.currentTime=Nt,Us(Nt),sl()}function Ba(n){if(!(pt!=="play"||Di||B>=124||!bt&&(B<3||B===39||B===92||B===115||B>=32&&B<37||B>=90&&B<92))){if(n==="dash"&&O.cd<=0){let[e,t]=Ff();O.dx=e,O.dy=t,O.dash=.16,O.inv=je(O.inv,.2),At=je(At,.29),O.cd=1.4,li(O.x,O.y,16,rt),Mn(670,130,.17)}n==="shock"&&O.energy>=6&&(At=.63,O.shock=.4,O.inv=je(.4,O.inv),O.energy=0,Mn(125,890,.28,.12),Uf(72))}}function Uf(n){for(let e of Ht)$t(O.x-e.x,O.y-e.y)<n&&(e.dead=!0,li(e.x,e.y,3,we))}function Ni(n=!1){ss||O.inv>0&&!n||O.hp<=0||Di||(O.hp--,tr.hits++,Gr=0,At=1,O.inv=zi()?1.6:ki()?.77:1.06,O.hurt=.28,Uf(36),li(O.x,O.y,34,ln,90),Mn(160,45,.21,.12,"triangle"),!O.hp&&zi()&&(O.hp=8,O.inv=3,li(O.x,O.y,48,rt)),O.hp||K3())}var uf=[],Z0=[0,0],zc=!1;function Ff(){if(ss)return[0,0];let n=+!!(pn.KeyD||pn.ArrowRight)-+!!(pn.KeyA||pn.ArrowLeft)+si.x+Z0[0],e=+!!(pn.KeyS||pn.ArrowDown)-+!!(pn.KeyW||pn.ArrowUp)+si.y+Z0[1],t=je(1,$t(n,e));return[n/t,e/t]}function j3(){let n=navigator.getGamepads?.()[0];if(!n||n.axes.length<2){Z0=[0,0],zc=!1;return}Z0=n.axes.slice(0,2).map(i=>at(i)<.18?0:i);let e=n.buttons.map(i=>i.pressed),t=i=>e[i]&&!uf[i];zc=!!e[6],pt==="play"?(t(0)&&Ba("dash"),t(2)&&Ba("shock"),t(9)&&Gi()):t(0)||t(9)?jc():t(12)?Ps(Rs-1):t(13)?Ps(Rs+1):t(1)&&Of(),uf=e}function Of(){pt==="pause"?sl():pt==="play"?Gi():pt!=="home"&&Ns()}window.addEventListener("keydown",n=>{if(n.altKey||n.ctrlKey||n.metaKey)return;let e=n.code;["Tab","F5","F12"].includes(e)||(n.preventDefault(),!$3(n)&&(pn[e]=1,!(n.repeat||!el.length)&&(e==="Escape"||e==="KeyP"?Of():e==="KeyF"?st("full").click():pt!=="play"?((e==="ArrowUp"||e==="KeyW")&&Ps(Rs-1),(e==="ArrowDown"||e==="KeyS")&&Ps(Rs+1),(e==="Enter"||e==="Space"||pt==="home"&&Rs===2&&e.startsWith("Arrow"))&&jc()):e==="Space"?Ba("dash"):e==="KeyE"&&Ba("shock"))))});window.addEventListener("keyup",n=>delete pn[n.code]);window.addEventListener("blur",()=>{pn={},pt==="play"&&Gi()});document.addEventListener("visibilitychange",()=>{document.hidden&&Gi()});Ts.addEventListener("webglcontextlost",()=>Gi());st("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():Ui.requestFullscreen?.().catch(()=>{})};st("pause").onclick=Gi;wt.onended=()=>{!Xn&&pt==="play"&&wt.ended&&Q3()};function Bf(n){wt.volume=n,st("sound").textContent=n?"\u58F0 "+tn(100*n)+"%":"\u9759\u97F3 \xD7"}st("sound").onclick=()=>{let n=[0,.25,.45,.7,1];Bf(n[(n.indexOf(wt.volume)+1)%n.length]),Xr()};var Li=null;Ui.onpointerdown=n=>{pt!=="play"||n.target.tagName==="BUTTON"||(n.pointerType==="touch"&&(Qc=!0,st("touch").hidden=B>=124),!(Li||B>=124)&&(Li={id:n.pointerId,x:n.clientX,y:n.clientY},Ui.setPointerCapture(n.pointerId)))};Ui.onpointermove=n=>{if(!Li||Li.id!==n.pointerId)return;let e=Ui.clientWidth*.045;si.x=ie((n.clientX-Li.x)/e,-1,1),si.y=ie((n.clientY-Li.y)/e,-1,1),st("knob").style.transform="translate("+si.x*75+"%,"+si.y*75+"%)"};Ui.onlostpointercapture=n=>{Li?.id===n.pointerId&&(Li=null,si.x=si.y=0,st("knob").style.transform="")};for(let[n,e]of[["flash","dash"],["shock","shock"],["slow","slow"]])st(n).onpointerdown=t=>{t.target.setPointerCapture(t.pointerId),e==="slow"?pn.ShiftLeft=1:Ba(e)},st(n).onlostpointercapture=()=>{e==="slow"&&(pn.ShiftLeft=0)};var zf=0,ws=null,kc=n=>n>=275&&n<Ve(88)?1:n>=315&&n<Ve(100)?2:n>=373&&n<396.92?3:0,nh=["","\u6298\u8FD4  /  W","\u788E\u754C  /  \u77AC\u65A9","\u65AD\u5F26  /  \u8FDE\u65A9"],e2=["","\u6CBF\u6298\u7EBF\u7684\u7A7A\u9699\u8EB2\u5F00\u8BB8\u91CE","\u7EA2\u7EBF\u4F9D\u6B21\u843D\u5200\u3000Shift \u5FAE\u8C03","\u7784\u51C6\u7EBF\u505C\u4F4F\u540E\uFF0C\u79BB\u5F00\u6574\u6761\u8272\u5E26"],t2=["","\u8BB8\u91CE\u4F1A\u6CBF W \u5F62\u6298\u7EBF\u51B2\u523A\u3002\u770B\u51C6\u7EBF\u6BB5\u4EAE\u8D77\u7684\u987A\u5E8F\uFF0C\u907F\u5F00\u6298\u89D2\uFF0C\u7EA2\u8272\u5200\u5149\u4F1A\u5207\u5F00\u96E8\u5F39\u3002","\u7EA2\u7EBF\u6309\u51FA\u73B0\u987A\u5E8F\u9010\u5200\u5288\u4E0B\u3002\u6309\u4F4F Shift \u8D34\u7F1D\u5FAE\u8C03\uFF0C\u7B49\u5200\u95EA\u8FC7\u5373\u53EF\u7A7F\u56DE\u3002","\u9884\u8B66\u5E26\u8BB0\u4F4F\u4F60\u521A\u624D\u7684\u4F4D\u7F6E\u3002\u4E0A\u4E0B\u79FB\u52A8\u5F15\u5F00\u8FDE\u65A9\uFF0C\u5728\u5409\u4ED6\u505C\u987F\u65F6\u6362\u65B9\u5411\u3002"],ns=[[],[],[],[]];function kf(n,e,t,i,s=!1){let r=ns[n].length;ns[n].push({i:r,k:n,at:e,open:je([0,275,315,373][n],e-t),hold:i,accent:s})}for(let n=2;n<64;n+=n%8===6?2:1){let e=Ve(80)+n*Pt;kf(1,e,n===2?e-275:.36,.236,n===2||n%4===0)}function Gf(n){let e=[[0,-1],[-90,1],[45,-1],[-45,1],[0,1],[-90,-1],[45,1],[-45,-1],[0,-1],[-90,-1],[-32,1],[58,-1],[0,1],[-90,1],[-32,-1],[58,1]],t=[],i=0;for(let s=92;s<100;s++){let r=s<96?[0,2,4,6]:s%2?[0,2,4,5,6]:[0,2,3,4,6];for(let a of r){let o=Ve(s)+(a-1)*Pt,[c,l]=e[i%e.length],h=c*he/180,f=Te(h),u=F(h),d=(i<4?10.8:i<16?10.15:9.55)+[3.8,0,-.72][n],p=Ue(i*5.23+1.8,d),_=at(u)*240+at(f)*135,m=[];for(let S=-Math.ceil(_/d)-1;S<=Math.ceil(_/d);S++){let C=S*d+p;if(at(C)>_+.001)continue;let T=240-u*C,w=135+f*C,A=-999,x=999;for(let[b,U,P]of[[f,T,480],[u,w,270]])if(at(b)>1e-4){let D=-U/b,G=(P-U)/b;A=je(A,dt(D,G)),x=dt(x,je(D,G))}x-A>3&&m.push({k:2,wave:i,dx:f,dy:u,angle:h,d:C,lo:A,hi:x,pitch:d,seed:oe(S*27+i*38)})}l<0&&m.reverse();let g=Pt*(i<4?2.5:2.72);for(let[S,C]of m.entries()){let T=o+S*g/m.length;t.push({...C,rank:S,at:T,life:dt(.0315,g/m.length),open:T-(Ve(92)-Pt-315),hold:dt(.021,g/m.length),accent:S===0||S===Ct(m.length*.5)})}i++}}return t.sort((s,r)=>s.at-r.at),t.map((s,r)=>({...s,i:r}))}ns[2]=Gf(1);var n2=[[373.394,373.535,373.835,374.12,374.27,374.395,374.53,374.7,374.84,374.99,375.105,375.255,375.385,375.535],[376.4,376.8,376.945,377.11,377.24,377.39,377.54,377.68,377.825,377.975,378.11,378.255,378.385,378.535,378.65,378.825,378.975,379.105],[380.03,380.235,380.385,380.54,380.675,380.81,380.975,381.105,381.265,381.405,381.53,381.7,381.8,381.95,382.09,382.285,382.415,382.58],[383.465,383.665,383.82,383.975,384.1,384.25,384.37,384.52,384.675,384.825,384.98,385.115,385.215,385.38,385.55,385.68,385.83,385.965],[386.885,387.1,387.245,387.405,387.535,387.685,387.825,387.96,388.11,388.255,388.4,388.545,388.68,388.81,388.98,389.115,389.255,389.415],[390.32,390.52,390.68,390.835,390.96,391.105,391.245,391.38,391.515,391.685,391.845,391.95,392.1,392.24,392.41,392.54,392.69,392.825],[393.755,393.95,394.105,394.255,394.395,394.53,394.675,394.81,394.97,395.14,395.25,395.405,395.55,395.685,395.825,395.98,396.13,396.32,396.43,396.56,396.745]];for(let n of n2)n.forEach((e,t)=>kf(3,e,.54,t%6===0?.092:.066,t%6===0||t===n.length-1));var ii=[],bt=0,bs=0,ff=1;function i2(){bt=0,ii=[],bs=0,ff!==cn&&(ns[2]=Gf(cn),ff=cn)}function s2(n){let{k:e,i:t,at:i,accent:s}=n,r={...n,x:O.x,y:O.y,fired:!1};if(e===1){let a=t%2,o=t*1.17;if(r.w=zi()?6:ki()?11:8.7,r.nodes=Array.from({length:5},(c,l)=>({x:l===0?-8:l===4?488:l*120+33*F(o*1.29+l*3.32),y:l%2?222+26*Te(o+l):l===2?45+26*F(o+l):38+19*F((t+(l===4?!a:a))*2.32)})),t%3!==1){let c=O.x<240?1:-1,l=r.nodes;c<0&&l.reverse();let h=c>0?O.x:480-O.x,[f,u,d]=l,p=ie((O.y-f.y)/(u.y-f.y),.01,.99),_=ie((h+8)/p-8,61,193),g=230+11*F(t*.81);h>p*193-8*(1-p)?(g=ie(h+p*116,148,311),_=ie((h-(1-p)*g)/p,53,g-47)):g=je(g,_+56),u.x=c>0?_:480-_,d.x=c>0?g:480-g,c<0&&l.reverse()}a&&r.nodes.reverse()}else{if(e===2)return r;r.angle=[-.3,.14,-.06,.33,-.19,.025,.255,-.11,.06,-.36,.21,-.02][t%12]*(t%24<12?1:-1),r.w=(s?10.2:6.45)*(zi()?.67:ki()?1.26:1),r.color=s?"#ffad39":t%2?"#ff286b":"#9962ff"}return r}var Vf=.113,Hf=1.65,r2=.0315;function ih(n,e,t){let i=(e-240)*n.dx+(t-135)*n.dy,s=(t-135)*n.dx-(e-240)*n.dy,r=ie((i-n.lo)/(n.hi-n.lo));return at(s-n.d)-1.7-Vf-Hf*4*r*(1-r)}function a2(n,e,t,i,s){let r=(n+e)*.5;M.moveTo(n,t-i),M.quadraticCurveTo(r,t-i-s*2,e,t-i),M.lineTo(e+6,t),M.lineTo(e,t+i),M.quadraticCurveTo(r,t+i+s*2,n,t+i),M.lineTo(n-6,t),M.closePath()}function o2(n,e){let t=e-n.at;if(t>=n.life||e<n.open)return;let{angle:i,d:s,lo:r,hi:a,seed:o}=n;if(M.save(),M.translate(240,135),M.rotate(i),t<0){let c=ie((e-n.open)/.054),l=ie(1+t/.142),h=Xe(r,a,se(c));if(Re(r,s,h,s,"#1f000d",1.28,.65),Re(r,s,h,s,"#ff1532",.63+l*.21,.93),Re(r,s,h,s,"#ffa183",.26,.23+l*.74),Re(r,s,r+6,s,"#ff6a50",1.35,.84),c<1)Re(je(r,h-32),s,h,s,"#ff3528",1.18),Re(je(r,h-12),s,h,s,Ee,.6),qe||$e(h,s,16,"#ff1529",.84);else{Re(a-6,s,a,s,"#ff8869",1.22,.91);let f=Xe(r,a,Ue(o+(e-n.open)*1.35,1));Re(f-8,s,f+2,s,"#ff9c8a",.63,.9)}}else{let c=t/n.life,l=1-.61*c*c;for(let[h,f,u,d]of[[.22,2.55,.21,"#680024"],[Vf,Hf,0,"#ff2540"],[.03,.56,-.84,"#ff9e54"],[.025,.97,.17,"#fffef6"]])M.beginPath(),a2(r,a,s+u*l,h*l,f*l),M.fillStyle=d,M.fill();if(!qe){M.globalCompositeOperation="lighter";let h=Xe(r,a,.28+.34*o+.17*c);$e(h,s,62,"#ff3525",.88),Re(h-31,s-.6,h+46,s+.2,Ee,.7,.9);for(let f=0;f<8;f++){let u=n.i*37+f*5,d=Xe(r,a,oe(u)),p=s+(f%2?1:-1)*(.91+3*oe(u+1));Re(d,p,d+4+31*oe(u+3),p-.42,f%2?Ee:"#ff8542",.42,.89)}}}M.restore()}function l2(){let n=!1,e=!0;for(let t of ii){if(t.at+t.hold<=sh)continue;let i=ih(t,O.x,O.y);i<7&&(n=!0),i<0&&(e=!1)}n&&(it(O.x,O.y,2.46,Sn),it(O.x,O.y,1.7,rt),it(O.x,O.y,.68,Ee),it(O.x,O.y,3.6,e?"#40ffc4":"#ff463b",.8))}function df(n,e,t,i){if(n.k===2)return ih(n,e,t);if(n.k===3)return at((t-n.y)*Te(n.angle)-(e-n.x)*F(n.angle))-n.w;let s=(i-n.at)*4/n.hold,r=1e4;for(let a=0;a<4;a++)if(s>=a&&s<a+1.76){let o=n.nodes[a],c=n.nodes[a+1];r=dt(r,al(e,t,o.x,o.y,c.x,c.y)-n.w)}return r}function c2(n){let e=kc(n);if(e!==bt)for(bt=e,ii=[],bs=0,Bi=[],xi=[],Oi=[],Ht=[],is=null;bs<ns[e].length&&ns[e][bs].at<n-.017;)bs++;if(e){for(;bs<ns[e].length&&ns[e][bs].open<=n;)ii.push(s2(ns[e][bs++]));for(;ii.length&&ii[0].at+(e===2?r2:ii[0].hold+.34)<n;)ii.shift()}}function h2(n){let e=bt;for(let t of ii){let i=n-t.at;if(i<0)continue;if(e===2){if(i>=t.hold)continue;t.fired||(t.fired=!0,t.accent&&(At=je(At,t.rank===0?.42:.3),ss||Mn(t.rank===0?1230:870,95,.068,.023,"triangle")));let r=ih(t,O.x,O.y);r<0?Ni():r<1.05&&Hr(t);continue}if(!t.fired&&(t.fired=!0,At=je(At,t.accent?.55:e===1?.42:.29),!ss&&((e!==3||t.accent)&&Mn(540,65,.103,e===3?.029:.044,"triangle"),e===3&&li(t.x,t.y,t.accent?30:13,t.color,175),e===1)))for(let r of t.nodes.slice(1,4))li(r.x,r.y,9,"#ff3b58",157);if(i>=t.hold)continue;let s=df(t,O.x,O.y,n);if(s<0?Ni():s<5&&Hr(t),e===1&&Ht.length)for(let r of Ht)!r.dead&&df(t,r.x,r.y,n)<5&&(r.dead=!0)}}function Gc(n){let e=ii.findLast(c=>c.at<=n)||ii[0];if(!e)return null;let t=ie((n-e.at)/e.hold)*4,i=dt(3,Ct(t)),s=t-i,r=e.nodes[i],a=e.nodes[i+1],o=a.x-r.x;return{x:ie(Xe(r.x,a.x,s),9,471),y:Xe(r.y,a.y,s),h:t>0&&t<4?39:45,flip:o>0,active:t>0&&t<4,a:F(he*s)*bn(a.y-r.y,at(o))*Math.sign(o)*.77,ghost:!1}}function Wf(n,e,t,i,s,r,a,o,c=1){if(a<.01)return;let l=$t(t-n,i-e);M.save(),M.translate(n,e),M.rotate(bn(i-e,t-n)),c<0&&(M.translate(l,0),M.scale(-1,1)),Ge(0,-r,l,2*r,s,.29*a),Un(0,0,l,0,s,5.5*r,a*(qe?.54:1));for(let h of[-1,1])Re(0,r*h,l,r*h,s,.8,.96*a),Re(0,r*h*.71,l,r*h*.71,Ee,.5,.86*a,[45,2,9,2]);if(M.beginPath(),M.moveTo(0,-r*.16),M.lineTo(l*.64,-r*.39),M.lineTo(l,0),M.lineTo(l*.28,r*.35),M.lineTo(0,r*.22),M.closePath(),M.fillStyle="#fffef0",M.globalAlpha=a,M.fill(),M.globalAlpha=1,!qe){for(let h=0;h<16;h++){let f=o*121+h*7,u=oe(f)*l,d=(oe(f+1)-.5)*5*r*(1.45-a);Re(u,d,u+oe(f+2)*l*.17,d*1.13,h%3?Ee:s,h%4?.37:1.03,a*.91)}Yr(0,1,l,0,o*747,s,.65,a*.82)}M.restore()}function u2(n,e){let t=(e-n.at)/n.hold,i=ie((e-n.open)/(n.at-n.open)),s=n.accent?"#fe234b":"#ff4066";for(let r=0;r<4;r++){let a=n.nodes[r],o=n.nodes[r+1],c=t*4-r;if(c<0){Re(a.x,a.y,o.x,o.y,"#ff2045",n.w*2,.11+.16*i);let l=bn(o.y-a.y,o.x-a.x),h=-F(l)*n.w,f=Te(l)*n.w;for(let u of[-1,1])Re(a.x+u*h,a.y+u*f,o.x+u*h,o.y+u*f,s,.64,.93,[4,1.2]);Re(a.x,a.y,o.x,o.y,Ee,.63,.56+.41*i);for(let u=0;u<4;u++){let d=Ue(u*.25+(e-n.open)*1.35,1);ci(Xe(a.x,o.x,d),Xe(a.y,o.y,d),5,1.6,rt,.95,l)}r<3&&(it(o.x,o.y,5+10*(1-i),s,.8),ci(o.x,o.y,5.6,5.6,Ee,.95,he/4))}else{let l=ie(1-je(0,c-1)*.09)*ie(1-(e-n.at-n.hold)/.213);if(Wf(a.x,a.y,o.x,o.y,s,n.w,l,n.i*4+r),c<2.7&&!qe){let h=ie(c),f=Xe(a.x,o.x,h),u=Xe(a.y,o.y,h);Yr(a.x,a.y,f,u,n.i*5+r,"#fff1ce",.95,l),$e(f,u,86,"#ff6e41",l)}c<2.7&&($e(o.x,o.y,63,s,ie(1.4-c*.5)),it(o.x,o.y,4+c*13,s,.72,ie(1-c*.41)))}}}function f2(n,e){let t=e-n.at,i=n.w,s=n.at-n.open,r=ie(1+t/s),a=n.i%2?-1:1,o=n.color;if(M.save(),M.translate(n.x,n.y),M.rotate(n.angle),t<0){let c=r>.7?"#ff744e":n.accent?"#ffcd70":"#ff5690";Ge(-600,-i,1200,i*2,c,.054+.152*r);for(let h of[-1,1]){Re(-600,i*h,600,i*h,c,.52+.42*r,.47+.52*r,[8,1.5]);let f=(1-r)*360;Re(h*f,0,h*(f+67),0,Ee,.94,r);for(let u=0;u<8;u++)ci(h*(f+u*12),h*i,5,.9,c,.92-u*.085,0)}Re(-600,0,600,0,c,.72,.93),r>.55&&Re(-600,0,600,0,Ee,.42,r,[9,6]);let l=6+(1-r)*16;it(0,0,l,c,.85,.88);for(let h=0;h<4;h++)Si(0,0,l+2,h*he/2+r*2,h*he/2+r*2+.74,Ee,.74,.82);ci(0,0,3,3,Ee,r,he/4)}else{let c=ie(1-je(0,t-n.hold)/.265)**1.36;if(c>.015){Wf(-505,0,505,0,o,i,c,n.i,a);let l=a*(t*4170-210);if($e(l,0,174,o,c),$e(0,0,72,Ee,.74*c),!qe)for(let h=0;h<26;h++){let f=n.i+h*15,u=oe(f)*930-465,d=(oe(f+3)-.5)*188*t*2;Re(u,d,u+a*(12+42*oe(f+4)),d*1.17,h%2?Ee:o,h%3?.66:1.45,c)}}}M.restore()}function d2(n){if(bt){Ge(0,0,480,270,"#040718",bt===2?.32:.14);for(let e of ii)e.k===1?u2(e,n):e.k===2?o2(e,n):f2(e,n);if(bt===1){let e=Gc(n);e?.active&&($e(e.x,e.y,54,ln,.96),Va(5,e.x,e.y,e.h,1,e.a,e.flip))}}}function Xf(n){if(n===124&&B===123&&!Di&&(Ni(!0),pt==="lost"))return;let e=B<0?"":Ut;Wr(n)&&(Jf=Array.from({length:6},()=>({}))),B=n,za=-1,Ut=qc[n]?.[1]||"",Oa=-1,zf=0,Pi=[],is=null,Bi=[],Oi=[],xi=[],[5,32,37,39,40,64,90,92,93,108,115,116,123,124].includes(n)&&(Ht=[]),!ss&&Af.includes(n)&&cn!==2&&(vi=n,n>0&&(Br=vi,Xr(),O.hp=je(O.hp,n%16===0||n===92?3:2))),(n===125||n===152||n===161||n===177)&&Mn(n===161?590:270,80,.21,.044,"triangle"),n===124&&(st("tools").classList.add("cinema"),st("touch").hidden=!0,Mn(90,30,1,.13),li(320,145,125,we,130)),In={x:ie(O.x,64,416),y:ie(O.y,64,206)};let t=O.y>135?-1:1;if(_i={x:ie(O.x+65*(O.x>240?-1:1),70,410),y:ie(O.y+t*42,74,196),old:e.startsWith("C4")&&!e.includes("\u793A")?ws:null},n>=108&&n<=114&&(_i.x=ie(O.x+(n>=112?-1:1)*48,90,390),_i.y=ie(O.y+t*30,76,194)),ws={x:_i.x+(n>=112?44:-44),y:_i.y},Ut.includes("B")&&!(n>=74&&n<88)){let i=n%2===1,s=i?0:480,r=O.y,a=(o,c,l,h,f,u=.91,d=!1)=>Bi.push({x1:o,y1:c,x2:l,y2:h,b:f,d:u,ghost:d||Ut.includes("\u7A7A"),vx:l-o,vy:h-c});if(Ut.startsWith("B3")){a(s,33,In.x,232,2,1);return}if(a(s,r,480-s,r,2),Ut.startsWith("B2")||Ut.startsWith("B4")){let o=r+t*48;a(480-s,o,s,Ut.startsWith("B4")?ie(r-t*24,35,235):o,5,.97,zi()||Ut.includes("\u534A"))}}}var za=-1,At=0,Gr=0,Vr=0,qf=-99,sh=0;var Vc=0,Hc=0;var p2=0,ki=()=>cn===2,rl=["#30ddff","#609bff","#c385ff","#ff498c","#ffe282","#77ffe1","#ff684f","#effaff"],ka=()=>[.76,1,1.21][cn];function dn(n,e,t,i,s,r=1.6,a=0,o=0,c=0,l=6,h=!1){if(Ht.length>=1750)return;let f=ki()?1.13:zi()?.91:1,u=Te(t)*i*f,d=F(t)*i*f;Ht.push({x:n,y:e,vx:u,vy:d,r,c:s,kind:a,turn:o,acc:c,life:l,ghost:h,age:0,id:p2++,x0:n,y0:e})}function Gn(n,e,t,i,s,r,a,o=0,c=1.64,l=0,h=0,f=5.8){let u=tn(r*ka());for(let d=0;d<u;d++){let p=d/u-.5;dn(n,e,t+p*a,i,s,c,l,o,h,f)}}function m2(n){if(Oa=n,!(B>=124)){if(Ut.includes("A3")&&(n===0||n===4&&!Ut.includes("\u5355"))){let e=[];for(let t=0;t<8;t++)(Ut.includes("\u5939")?[0,2,5,7].includes(t):t%2===B%2)!==(n===0)||Ut.includes("B")&&at(30+t*60-In.x)<92||e.push(30+t*60);Oi.push({kind:"column",list:e,b:n})}(n===2||n===6)&&Oi.length&&(At=je(At,.47),Mn(140,42,.25,.055,"triangle"));for(let e of Bi)e.b===n&&(Mn(340,45,.28,.11,"triangle"),li(e.x1,e.y1,24,ln,112),At=je(At,.54));Ut.startsWith("C4")&&n===6&&(Mn(130,32,.35,.12),At=.92),oi(Ve(B)+n*Pt)&&n%2===1&&(At=je(At,.36),Mn(1390,290,.096,.029,"triangle")),n===0&&B%4===0&&(qf=Ve(B),At=je(At,.36))}}var oi=n=>n>=253&&n<275,Is=n=>Ve(74)+(n*2-1)*Pt,Yf="\u6797\u9701  /  \u7275\u4E1D",Nr=-1,W0=!1,Ga=[];function Zf(){W0=!1,Nr=-1,Ga=[]}function rh(n){let[e,t]=J0(n),i=Ue((n-Is(0))/(n>=Is(16)?Pt:2*Pt),1),s=F(he*ie((i-.64)/.36))*.18-.22*Math.exp(-i*10),r=.055*F(n*3.5)+s,a=143,o=-46,c=-52;return{x:e+o*Te(r)-c*F(r),y:t+o*F(r)+c*Te(r),a:r,h:a}}function g2(n,e){let t=Is(n),i=n>=16&&n<24?t+Pt:0,s=n%2===0?1:-1,r=n>=8&&n<16,{x:a,y:o}=rh(e),c=n%4,l=(h,f,u,d,p,_,m)=>{let g=Ht.length,S=p>0?0:2;if(dn(h,f,u,d,S,m?2.13:1.51,m?2:1,0,0,3.6),Ht.length===g)return;let C=Ht.at(-1);C.command={at:t,rot:p,second:i,phase:0,leader:m,index:_}};if(r){let h=tn(31*ka()),f=.22*F(n*1.9);for(let u=0;u<h;u++){let d=(u/(h-1)-.5)*2.74,p=(u<h/2?1:-1)*(c<2?1.14:1.55);for(let _=0;_<4;_++){let m=94+28*_+24*Te(5*d+n*.74);l(a+Te(he+d)*_*5,o+F(he+d)*_*5,he+d+f,m,p,u,_===3&&u%3===0)}}}else{let h=tn((n<8?30:33)*ka()),f=F(n*1.72);for(let u=0;u<h;u++){let d=14+451*u/(h-1),p=n<4||u%2?s:-s;if(at(d-135-73*f)<16)continue;let m=(u%6<3?1:-1)*s*(n<4?he/2:n<8?1.19:1.42);for(let g=0;g<4;g++){let S=p>0?-6+9*g:276-9*g,C=104+50*(1+F(.48*u+n*.91))+g*3.8;l(d,S,p*he/2+(n>=16?.18*F(n+u*.34):0),C,m,u,g===3&&u%3===0)}}}}function _2(n){if(!oi(n)){W0&&Zf();return}for(W0||(W0=!0,Ht=[],Bi=[],Oi=[],is=null,Nr=je(0,Ct((n-Is(0)+2*Pt)/(2*Pt))));Nr<=24&&Is(Nr)-2*Pt<=n+1e-5;)g2(Nr,n),Nr++;Ga=Ga.filter(e=>n-e.t<.292)}function x2(n,e){let t=n.command;if(!t||t.phase===2||t.at-e>0)return;let s=t.rot,r=t.phase===0?.81:1.12,a=$t(n.vx,n.vy),o=bn(n.vy,n.vx)+s;t.leader&&n.x>0&&n.x<480&&n.y>0&&n.y<270&&Ga.push({x:n.x,y:n.y,t:t.at,c:n.c,vx:n.vx/a,vy:n.vy/a,nx:Te(o),ny:F(o)}),n.vx=Te(o)*a*r,n.vy=F(o)*a*r,n.c=t.phase===0?s>0?3:5:4,n.kind=t.leader?0:2,t.phase===0&&t.second?(t.phase=1,t.rot=-s*1.21,t.at=t.second):t.phase=2}function v2(n){let e=rh(n),t=Ue(n-Is(0),2*Pt);n>=Is(16)&&(t=Ue(t,Pt));let i=Math.exp(-t*10),s=ie((t-(n>=Is(16)?Pt:2*Pt)+.26)/.26);$e(e.x,e.y,41+i*57,we,.72),it(e.x,e.y,1.9,Ee),it(e.x,e.y,10+34*(1-i),we,.82,i*.78),Si(e.x,e.y,11+7*(1-s),n*6,n*6+5,Ee,.53,.87);let r=qe?4:12,a=0;for(let o of Ht){let c=o.command;if(!c||!c.leader||c.phase===2||o.x<0||o.x>480||o.y<0||o.y>270)continue;let l=c.at-n;if(l<=0||l>.37)continue;let h=1-l/.37,f=c.rot>0?"#77ecff":"#eea3ff";if(a++<r){M.beginPath(),M.moveTo(e.x,e.y);let _=Ue(c.index,5);M.quadraticCurveTo((e.x+o.x)*.5,(e.y+o.y)*.5+(_-2)*32*(1-h),o.x,o.y),M.strokeStyle=f,M.globalAlpha=(.23+.56*h)*F(he*h*.61),M.lineWidth=.39+.24*h,M.stroke(),M.globalAlpha=1;let m=se(h);ci(Xe(e.x,o.x,m),Xe(e.y,o.y,m)+2*m*(1-m)*(_-2)*32*(1-h),2.6,1.3,Ee,.9*h,he/4)}let u=bn(o.vy,o.vx)+c.rot,d=o.x+Te(u)*11,p=o.y+F(u)*11;Re(o.x,o.y,d,p,f,.64,h);for(let _ of[-1,1])Re(d,p,d-3*Te(u+_*.67),p-3*F(u+_*.67),Ee,.66,h);it(o.x,o.y,4.1-h*.7,Ee,.71,h)}for(let o of Ga){let c=ie((n-o.t)/.292),l=rl[o.c],h=1-c,f=22*h;Re(o.x-o.vx*f,o.y-o.vy*f,o.x,o.y,l,1.03,h),Re(o.x,o.y,o.x+o.nx*dt(22,42*c),o.y+o.ny*dt(22,42*c),Ee,.88,h),ci(o.x,o.y,4*h,4*h,Ee,h,he/4),qe||$e(o.x,o.y,13*h,l,h)}}function J0(n){return[365+26*F(n*.83)+6*Te(n*1.71),120+23*F(n*1.35)]}function y2(n,e){if(za=n,e<28||oi(e))return;if(bt===1){if(n%2===0){let[d,p]=J0(e);n%8===0&&Gn(d-15,p-5,bn(O.y-p+5,O.x-d+15)+.045,139,3,5,.45,0,1.7,2);for(let _=0;_<8;_++)dn(d-15,p-5,he+(_-3.5)*.27+F(e*4)*.48,84,_%2?5:0,1.58,1,.28*Te(e*2),.071,4)}return}if(B>=123||B<3||B>=32&&B<37||B===39||B>=90&&B<92||B===115)return;let t=Ut.slice(0,2),i=B*32+n,s=n/4,r=i*Pt/4,a=ka(),[o,c]=J0(e),l=o-25,h=c-12;if(B===8){let d=se((e-28)/1.33);l=o-Xe(4.4,25,d),h=c-Xe(2.4,12,d)}let f=B%2?1:-1,u=B<5||B===37||B===38||B===92;if(B===3||B>=37&&B<39)n%2===0&&Gn(l,h,he+F(r*1.7)*.72,89,0,8,1.2,0,1.4,1);else if(B<32)if(B<10){let d=1.95+.8*Te(r*1.41);for(let p=0;p<(ki()?8:6);p++){let _=d+p*.42;dn(l,h,_,83+8*F(p*3.13),p%2?0:5,n%4===0?2.35:1.55,1,.27*F(r),.047),n%4===0&&dn(l,h,_+.07,69,1,1.38,0,.27*F(r))}n%8===0&&Gn(l,h,he,65,2,23,3,.09,1.32,0)}else if(t==="A1"){if(n%4===0){let d=tn(37*a);for(let p=-3;p<d+5;p++){let _=p*480/d+4*F(r*2+p*.27),m=r*2.3+_*.028;at(_-177-100*F(r*.98))<22||dn(_,-8-13*(1+F(m)),he*.5+.24*F(r),98+17*Te(m),p%5===0?5:0,1.6,1,.1*F(m*.41))}}if(n%2===0)for(let d=-2;d<=2;d++)dn(l,h,he+F(r*2)*.61+.13*d,118,2,1.8,0,-.13)}else if(t==="A2"){if(n%6===0){let d=(B%2?230:280)+52*F(r*.53),p=127+24*Te(r),_=tn(64*a);for(let m=0;m<_;m++){let g=qn*m/_+n*.036,S=Te(5*g+r*1.92);Te(g-he-F(r)*.5)>.981||dn(d,p,g,56+S*18,S>.56?3:n%12===0?2:0,S>.56?2:1.45,S>.56?2:0,.39*f,.11,4.8)}}n%3===0&&Gn(l,h,he+.72*F(r*3.7),128,5,5,.46,-.21,1.45,1)}else{if(n%2===0)for(let d=0;d<7;d++){let p=he+.68*F(r*1.9)+.22*(d-3);dn(l,h,p,101,d%2?0:1,1.6,1,.34*F(r*.71))}for(let d of[-1,1])n%4===0&&Gn(224+d*198,255,-he/2-d*.55,67,2,17,1.38,.36*d,1.55,2)}else if(B<90){if(B>=88){n%4===0&&B===88&&Gn(l,h,he,67,0,28,3.4,.35,1.4,1);return}let d=B<48?0:B<56?1:B<64?2:B<72?3:B<80?4:5;if(d===0||d===3){if(n%4===0)for(let _=0;_<24;_++){let m=_*21,g=B%2===0;dn(m,g?-8:278,(g?he/2:-he/2)+.19*F(r*2+m*.04),71+14*Te(m*.07+r),_%3?1:5,1.44,0,0)}let p=d===3?10:8;for(let _=0;_<p;_++){let m=he+F(r*1.64)*.37+(_-(p-1)*.5)*.25;dn(l,h,m,90+13*F(r*2),_%3===0?3:_%2?5:0,n%4===0?2.15:1.52,n%4===0?2:1,.27*Te(r*.9),.06)}n%4===0&&Gn(l,h,he-n*.023,97,2,30,2.89,-.17,1.42,0)}else if(d===1||d===4){for(let p of[-1,1]){let _=234+121*p,m=135+106*p;for(let g=0;g<6;g++){let S=-p*(.48+g*.43+F(r*1.9)*.58);dn(_,m,S,72+8*Te(r*4),g%2?2:p===1?3:0,1.62,g%3?1:2,.26*p)}}n%8===0&&Gn(l,h,he,95,5,22,2.8,.11,1.5,0)}else{if(n%3===0){let p=tn((d===5?39:31)*a);for(let _=0;_<p;_++){let m=_*480/p,g=F(r*2+m*.026),S=_%2||d===2;at(m-210-131*F(r*1.2))<19||dn(m,S?-6:272,(S?he/2:-he/2)+g*.36,85+15*g,S?0:3,1.56,1,.16*g)}}n%2===0&&Gn(l,h,he+.41*Te(r*3.34),111,d===2?1:2,9,1.52,.24*F(r),1.7,2)}t==="B3"&&n>=13&&n<=19&&n%2===1&&Gn(In.x,240,-he/2,93+(n-14)*5,3,26,2.78,.13*f,1.44,1),n%8===0&&d>=3&&Gn(466,135,he+.26*F(r),136,5,10,1.57,-.14,1.58,1)}else if(t==="C1"){for(let d of[-1,1])for(let p=0;p<(ki()?7:5);p++){let _=he+d*(F(r*2.3)*.45+.13+p*.21);dn(340,135+16*F(r),_,86+16*p%17,p===2?4:d<0?0:2,1.5,2,-d*.28,.066,4.2)}n%4===0&&Gn(340,135,he,88,7,24,3.9,f*.3,1.27,0)}else if(Wr(B))T2(n,e);else if(t==="C2"||t==="C3"){if(n%4===0){let d=tn(56*a),p=t==="C2"?82:73;for(let _=0;_<d;_++){let m=qn*_/d+n*.03,g=F(m*6-r*2)*.55;dn(300+64*Te(r*.6),135+36*F(r*.65),m,p+g*36,g>.27?4:_%2?2:0,1.56,g>.27?2:0,f*.32,.09,4.2)}}t==="C3"&&n%2===0&&Gn(0,135,Te(r*2.4)*.5,92,3,6,1.1,0,1.4,1)}else if(t==="C4"&&n<20&&n%3===0)for(let d=0;d<48;d++){let p=qn*d/48+.045*n,_=150+55*at(Te(p));dn(_i.x+_*Te(p),_i.y+_*F(p),p+he+.42*f,88,d%3===0?4:d%2?2:0,1.6,2,-.47*f,0,1.82)}if(u)for(let d=Ht.length-1;d>=0&&Ht[d].age===0;d--)Ht[d].ghost=!0}function S2(n,e,t){let i=B===31||B===89||B===114||B===122,s=ie(Ct(t*4),0,31);for(;za<s;)y2(za+1,n);let r=B>=92&&xi.find(c=>c.type==="box"),a=zi()?22:ki()?8:13,o=0;for(let c=0;c<Ht.length;c++){let l=Ht[c];if(l.dead)continue;l.command&&x2(l,n);let h=l.turn*e,f=1+l.acc*e-.5*h*h,u=l.vx;if(l.vx=f*u-h*l.vy,l.vy=f*l.vy+h*u,l.x+=l.vx*e,l.y+=l.vy*e,l.age+=e,l.age>l.life||l.x<-42&&l.vx<0||l.x>520&&l.vx>0||l.y<-50&&l.vy<0||l.y>308&&l.vy>0)continue;let d=!1;r&&at(l.y-r.y)<a&&B<108&&l.x<225&&l.vx<0&&(d=!0),B>=108&&r&&r.w<480&&at(l.x-r.x)<19&&at(l.y-r.y)<17&&(d=!0),Ut.startsWith("C2")&&xi.some(_=>at(l.x-_.x)<(_.type==="plumes"?52:43)&&at(l.y-_.y)<(_.type==="plumes"?_.h*.48:18))&&(d=!0),Oi.length&&Oi.some(_=>_.kind==="column"&&t-_.b>1.3&&t-_.b<3)&&at(l.x%60-30)<9&&l.vy<0&&(d=!0);for(let _ of Bi)if(_.q>=0&&_.q<=2.56&&al(l.x,l.y,_.x1,_.y1,_.x,_.y)<(ki()?18:24)){d=!0,qe||li(l.x,l.y,2,rl[l.c],58);break}if(d)continue;i&&(l.life=dt(l.life,l.age+je(0,(7.75-t)*Pt)));let p=(O.x-l.x)**2+(O.y-l.y)**2;!l.ghost&&l.age>.21&&l.age<l.life-.12&&(p<(l.r+1.7)**2?Ni():p<(l.r+6.1)**2&&Hr(l)),Ht[o++]=l}Ht.length=o}function al(n,e,t,i,s,r){let a=s-t,o=r-i,c=ie(((n-t)*a+(e-i)*o)/(a*a+o*o||1));return $t(n-t-a*c,e-i-o*c)}function Hr(n){O.inv>0||n.grazed||(n.grazed=!0,zf++,Gr++,Vr=2.25,tr.graze++,tr.graze%4===0&&(O.energy=dt(6,O.energy+1),Mn(O.energy===6?820:420,1010,.1,.025)),li(O.x,O.y,3,rt,28))}function M2(n){is=null;for(let e of Bi){let t=(n-e.b)/e.d,i=t>=0&&t<=1,s=ie(t);if(e.x=e.x1+e.vx*s,e.y=e.y1+e.vy*s,e.q=t,n>=e.b-2&&n<=e.b+e.d+1.5&&(is={x:i?e.x:ie(e.x,28,452),y:e.y,h:i?34:45,a:i?bn(e.vy,at(e.vx))*Math.sign(e.vx):0,flip:e.vx>0,active:i,ghost:e.ghost},!i&&t>1&&(is.flip=!is.flip)),i&&!e.ghost){let r=$t(e.vx,e.vy),a=e.vx/r*15,o=e.vy/r*15,c=al(O.x,O.y,e.x-a,e.y-o,e.x+a,e.y+o);c<=12?Ni():c<20&&Hr(e)}}}var Jf=[],Wr=n=>n>=100&&n<104,$f=["#73edff","#cd8aff","#ffcb75"];function Kf(n,e){let t=In.y>135?-1:1,i=n?52-e*13:10+e*13;return In.y+t*i}function b2(n){for(let e=0;e<2;e++)if(!(n-4*e<0))for(let i=0;i<3;i++){let s=1.5+e*4+i*.5,r=(n-s)*Pt,a=488-r*488,o=Kf(e,i),c=zi()?62:ki()?34:42;if(!(a<-22)&&(xi.push({type:"plumes",x:a,y:o,h:c,id:i,group:e,fire:s,age:r,live:a<=480}),at(a-O.x)<8.7)){let l=c*.5-at(O.y-o)-2.3;l<0?Ni():l<5&&Hr(Jf[e*3+i])}}}function T2(n,e){let t=n%16;if(t!==6&&t!==8&&t!==10)return;let i=Ct(n/16),s=(t-6)/2,r=(B+i)%2?-1:1,a=tn(98*ka()),o=326+48*Te(e*1.43),c=129+36*F(e*2.31),l=Kf(i,s);for(let h=0;h<a;h++){let f=qn*h/a+r*s*.086+e*.076,u=Te(6*f+r*s*.27),d=94+u*32+s*7;dn(o,c,f,d,h%5===0?7:[0,2,4][s],1.47,u>.27?2:1,r*(.25+s*.08),.065,2.32)}At=je(At,.26+s*.065),ss||(li(471,l,13,$f[s],125),Mn(920+s*141,178,.083,.038,"triangle"))}function E2(n,e){let{x:t,y:i,id:s,age:r,h:a}=n,o=$f[s];if(r<0){let l=469-s*14,h=ie(1+r/.64);Es(l,i,12,a,o,.42+.55*h),yt(String(s+1),l,i,6,o,"center");for(let f of[-1,1])Re(l-5,i+f*a/2,480,i+f*a/2,o,1),Re(l-57*h,i+f*a/2,l-5,i+f*a/2,o,.48,.82,[3,3]);return}let c=ie(1-r*7);!qe&&c>0&&$e(472,i,122,o,c);for(let l of[-1,1]){let h=i+l*a/2;Un(t,h,t,h+l*270,o,7.6,.91),Re(t,h,t+50,h,o,.86,.8),$e(t,h,24,o,.85);for(let f=0;f<22;f++){let u=h+l*(6.6+f*12.1);if(u<-9||u>279)break;let d=oe(f*37+s*6+l),p=57+31*d+s*5,_=l*(.065+.085*d+.025*F(e*31+f));if(Jt(f%5===4?"black":"quill",t+p*.47,u,p,13.6,.95,he+_,!1,1.07,45),Re(t-3,u,t+p*.71,u+p*_*.53,o,.79,.78),!qe){Re(t-2,u,t+13,u+l*1.1,Ee,.66,.94);let m=Ue(e*2.2+d,1);Re(t+p*.65+22*m,u,t+p+17*m,u-.5,o,.62,.63*(1-m))}}}Es(t,i,15,a,o)}function A2(n){xi=[];let e=Ut.slice(0,2),t=zi()?16:ki()?-12:0;function i(s,r,a,o,c,l=1,h=0){let f=c&&!Ut.includes("\u7A7A")&&!Ut.includes("\u793A");xi.push({type:"box",x:s,y:r,w:a,h:o,live:f,g:l,id:h}),f&&(at(O.x-s)>a/2-3||at(O.y-r)>o/2-3)&&Ni()}if(e==="C1"){let s=Xe(In.y,B===120?135:ie(In.y+(In.y>135?-1:1)*(Ut.includes("\u79FB")?78:57),60,210),se((n-2)/4));i(240,s,512,(B<94?104:76)+t,n>=2&&n<6.7,dt(ie((n+.2)/2),ie((8-n)/1.3)))}if(Wr(B))b2(n);else if(e==="C2")for(let s=0;s<2;s++){let r=B===121?135-s*40:In.y+(In.y>135?-40:40)*s,a=488-(n-2-s*2)*Pt*320,o=68+t;a<-15||(xi.push({type:"wall",x:dt(474,a),y:r,h:o,live:a<=480,id:s}),at(a-O.x)<9&&at(O.y-r)>o/2-3&&Ni())}if(e==="C3"&&(n<3&&Pi.length<=Ct(n*2)&&Pi.push({x:O.x,y:O.y}),n>=5&&n<7))for(let s=1;s<Pi.length;s++){let r=Pi[s-1],a=Pi[s],o=(n-5)*3-s+1;o>=0&&o<1.45&&al(O.x,O.y,r.x,r.y,a.x,a.y)<13&&Ni()}if(e==="C4"&&(_i.old&&n<.74&&i(_i.old.x,_i.old.y,88+t,68+t,!0,1,2),n>=1)){let s=n>6.77,r=s?ws:_i;(n<6.77||B!==114&&B!==119)&&i(r.x,r.y,88+t,68+t,n>=6&&n<6.76,ie((n-1)/5),s?2:1)}if(B===123){let s=Xe(In.x,300,se(n/4)),r=Xe(In.y,135,se(n/4));zi()&&(O.x=Xe(O.x,s,.07),O.y=Xe(O.y,r,.07)),!Di&&n>=6&&at(O.x-300)<=44&&at(O.y-135)<=34&&(Di=!0,Mn(340,1200,.7,.12),li(O.x,O.y,70,rt,110)),xi.push({type:"goal",x:s,y:r,w:88,h:68,live:Di,g:1})}}function Qf(n,e){At=je(0,At-e*2.65),Vr-=e,Vr<0&&(Gr=0);let t=je(0,Fa(n)),i=Ct(t),s=(t-i)*8;if(i!==B&&Xf(i),pt!=="play")return;for(let c of Or)c.x+=c.vx*e,c.y+=c.vy*e,c.vy+=64*e,c.life-=e;if(Or=Or.filter(c=>c.life>0),B>=124)return;c2(n),_2(n),!bt&&(B<3||B>=32&&B<37||B===39||B===90||B===91||B===92||B===115)&&(O.x=Xe(O.x,112,1-Math.exp(-e*3)),O.y=Xe(O.y,135,1-Math.exp(-e*3)));for(let c of["inv","cd","dash","hurt","shock"])O[c]=je(0,O[c]-e);let[r,a]=Ff();O.slow=pn.ShiftLeft||pn.ShiftRight||zc,O.moving=$t(r,a)>.1,r&&(O.facing=Math.sign(r));let o=O.slow?bt===2?38:61:180;if(!Di&&B>=3&&(bt||!(B>=32&&B<37||B===39||B>=90&&B<=92||B===115))&&(O.x=ie(O.x+e*(O.dash?O.dx*287.5:r*o),16,464),O.y=ie(O.y+e*(O.dash?O.dy*287.5:a*o),32,238)),!(n<28)&&(G2(n),bt&&h2(n),!(bt>=2||pt!=="play"))){if(n>=.546)for(;Oa<Ct(s);)m2(Oa+1);M2(s),B>=92&&A2(s);for(let c of Oi)if(c.kind==="column"&&s>=c.b+2&&s<c.b+3)for(let l of c.list){let h=at(l-O.x);h<23?Ni():h<31&&Hr(c)}S2(n,e,s)}}function ah(n,e=70){for(let t=0;t<e;t++){let i=Ue(oe(t+10)*510+n*(3+7*oe(t)),502)-11,s=Ue(oe(t)*287-n*(4+11*oe(t+5)),278)-4,r=oe(t+31);ai(i,s,.35+r,.35+r,"#ffe79b",.67+.27*F(n+t),n+t)}}function w2(n,e,t,i,s){M.beginPath(),M.moveTo(n,e);for(let r=1;r<=60;r++){let a=r/60;M.lineTo(Xe(n,t,a),Xe(e,i,a)+F(a*he)*(18+F(r*2.5+s*6)*2+F(s+a*7)*6))}M.strokeStyle="#380d1b",M.lineWidth=1.6,M.stroke(),M.strokeStyle="#f83948",M.lineWidth=.65,M.stroke()}function Va(n,e,t,i,s=1,r=0,a=!1){let o=Yn["s"+n],c=i*o.width/o.height;M.save(),M.translate(e,t),M.rotate(r),a&&M.scale(-1,1),M.globalAlpha=ie(s),M.drawImage(o,-c/2,-i/2,c,i),M.restore()}var zr=26;function jf(n){let e=O.x,t=O.y,i=O.dash?21:zr;if(B>=116){let s=ie((B-116)/6),r=1-Ue(n*2.33,1);M.beginPath(),M.moveTo(-1,230),M.quadraticCurveTo(e*.42,248+7*F(n),e-4,t+4),M.strokeStyle="#ffb756aa",M.lineWidth=.65,M.stroke();let a=1-r;it(2*a*r*e*.42+e*a*a,r*r*230+2*a*r*(248+7*F(n))+(t+4)*a*a,1.5,rt),Di&&(Xt(300,135,85,Ee,.52),Re(300,135,300,242,rt,3),Xt(300,237,44,rt,.6))}if(O.inv>0&&it(e,t,13.5+F(n*7),rt,1,O.dash?1:.5),O.shock&&it(e,t,(.4-O.shock)*170,rt,2,O.shock*2.5),O.shock){let s=(.4-O.shock)*212;Ls(e,t,n,s,rt,O.shock*2.2),$e(e,t,s,rt,O.shock*2)}if(O.dash&&(Un(e,t,e-56*O.dx,t-56*O.dy,rt,7,O.dash*5),$e(e,t,42,rt,.6)),O.dash)for(let s=1;s<5;s++)Va(7,e-O.dx*s*6,t-O.dy*s*6,i,.44-s*.08,0,O.facing<0);for(let s=0;s<12;s++){let r=Ue(n*1.88+oe(s),1),a=e-5*O.facing-r*(O.moving?26:5)*O.facing,o=t+r*(12+6*oe(s));Re(a,o,a-1.8*O.facing,o+1,s%3?rt:Ee,.56,(1-r)*.91)}Xt(e,t,20,rt,.24),Va(O.dash?7:6,e,t,i,O.hurt>0?.65:1,O.moving&&!O.dash?.21*O.facing:0,O.facing<0),it(e,t,3.45,Sn),it(e,t,2.65,rt),it(e,t,1.7,Ee),Si(e,t,10.2,0,qn,rt,.58,.73),O.cd<=0&&Si(e,t,11.4,n*3,n*3+2.4,Ee,.7,.94),O.slow&&it(e,t,6.1,Ee,.55),O.cd>0&&(M.beginPath(),M.arc(e,t,8.5,-he/2,qn*(1-O.cd/1.4)-he/2),M.strokeStyle=rt,M.lineWidth=1,M.stroke()),O.hurt>0&&!qe&&(Ge(0,0,480,270,ln,O.hurt*.58),Es(240,135,475,265,ln))}var Cs,Wc;var ol=0,ll=0;var C2=rl.map(n=>new ft(n));function R2(){let n=new _a;n.index=Fr.index,n.setAttribute("position",Fr.attributes.position),n.setAttribute("uv",Fr.attributes.uv);for(let t of["orbit","tint","style"])n.setAttribute(t,new Ys(new Float32Array(1800*4),4).setUsage(N0));let e=new Dn({transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,blending:qo,blendSrc:Yo,blendDst:va,vertexShader:`
 attribute vec4 orbit,tint,style;
 varying vec2 v;
 varying vec4 c,k;
 void main(){
 vec2 forward=orbit.zw;
 v=vec2(uv.x*16.-11.,(uv.y-.5)*10.);
 c=tint;k=style;
 vec2 d=vec2(forward.x,-forward.y);
 vec2 xy=orbit.xy+vec2(1.,-1.)*style.x*(v.x*d+v.y*vec2(-d.y,d.x));
 gl_Position=vec4(xy/vec2(240.,-135.)+vec2(-1.,1.),0.,1.);
 }`,fragmentShader:`
 varying vec2 v; varying vec4 c,k;
 void main(){
 float kind=k.y; float l=length(v);
 float r=l;
 if(kind>.5)r=length(vec2((v.x+.24)*.61,v.y*1.06));
 if(kind>1.5)r=(abs(v.x)*.38+abs(v.y)*.94);
 float y=v.y+.014*k.z*v.x*v.x;
 float edge=1.-smoothstep(.98,1.24,r);
 float core=1.-smoothstep(.33,.82,r);
 float comet=exp(-abs(y)*3.4+min(v.x,0.)*.32)*smoothstep(-11.,-4.,v.x)*(1.-smoothstep(0.,1.,v.x));
 float aura=exp(-.26*l*l);
 float line=exp(-abs(y)*16.-abs(v.x)*.53);
 float cut=1.-smoothstep(1.12,1.75,r);
 vec3 pigment=c.rgb*(edge*1.09+comet*.72+line*.53+aura*.48+exp(-abs(r-.89)*9.)*.75);
 pigment+=vec3(1.,1.04,1.1)*core*1.8;
 if(k.w<0.)pigment=c.rgb*.9*(1.-smoothstep(.04,.24,abs(r-.89)))+.2*comet*c.rgb;
 gl_FragColor=vec4(pigment*c.a,cut*.91*c.a);
 }`});Cs=new fn(n,e),Cs.frustumCulled=!1,Cs.renderOrder=3010,kr.add(Cs)}function I2(){let n=B>=3&&B<124&&!(B>=32&&B<37||B===39||B===90||B===91)&&!!O&&(pt==="play"||pt==="test"||pt==="lost");if(Cs&&(Cs.visible=n),!n)return;let e=Cs?.geometry.attributes,t=0;for(let i of Ht){if(i.dead||i.x<-22||i.x>500||i.y<-18||i.y>290)continue;let s=ie(i.age*5.8)*ie((i.life-i.age)*5),r=$t(i.vx,i.vy),a=i.r*(1+.5*(1-ie(i.age*4)));if(Wt){let o=C2[i.c];e.orbit.setXYZW(t,i.x,i.y,i.vx/r,i.vy/r),e.tint.setXYZW(t,o.r,o.g,o.b,s*(i.ghost?.65:1)),e.style.setXYZW(t,a,i.kind,i.turn*5,i.ghost?-1:1),t++}else{let o=rl[i.c];Re(i.x,i.y,i.x-i.vx*.085,i.y-i.vy*.085,o,1.6,s*.5),Xt(i.x,i.y,a*3.1,o,.77*s),it(i.x,i.y,a,o,i.ghost?.6:0,s),i.ghost||it(i.x,i.y,a*.55,Ee,0,s)}}if(Wt){Cs.geometry.instanceCount=t;for(let i of[e.orbit,e.tint,e.style])i.needsUpdate=!0}}function P2(){let n=Ts.width,e=Ts.height,t=Wt.extensions.has("EXT_color_buffer_float")?zn:Rn,i=(_,m)=>new wn(_,m,{type:t,depthBuffer:!1,generateMipmaps:!1}),s=i(n,e),r=i(n/4,e/4),a=i(n/4,e/4),o=new br,c=new Er(-1,1,1,-1,0,2),l=new fn(new _s(2,2));l.frustumCulled=!1,o.add(l);let h=(_,m)=>new Dn({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 q; "+_,uniforms:Object.fromEntries(Object.keys(m).map(g=>[g,{value:m[g]}]))}),f=h(`
 uniform sampler2D src; uniform vec2 texel;
 vec3 cut(vec2 p){vec3 c=texture2D(src,p).rgb;return c*smoothstep(.13,.68,max(c.r,max(c.g,c.b)));}
 void main(){
 vec2 f=texel*1.06; vec2 j=vec2(f.x,-f.y);
 gl_FragColor=vec4((cut(q+f)+cut(q-f)+cut(q-j)+cut(q+j))*.25,1.);
 }`,{src:s.texture,texel:new ut(1/n,1/e)}),u=h(`
 uniform sampler2D src;uniform vec2 delta;
 void main(){vec3 c=texture2D(src,q).rgb*.227;
 vec2 p=delta*1.3846;c+=(texture2D(src,q+p).rgb+texture2D(src,q-p).rgb)*.3162;
 p=delta*3.2307;c+=(texture2D(src,q+p).rgb+texture2D(src,q-p).rgb)*.0703;
 gl_FragColor=vec4(c,1.);}`,{src:r.texture,delta:new ut}),d=h(`
 uniform sampler2D src,bloom;uniform vec4 lens;
 void main(){
 vec2 p=q-.5;
 float r=dot(p,p);
 vec2 dist=p*vec2(1.,.68)*(.0019+lens.y*.013)*r*2.;
 vec3 c=texture2D(src,q).rgb;
 c.r=texture2D(src,q+dist).r;c.b=texture2D(src,q-dist).b;
 vec3 diffuse=texture2D(bloom,q).rgb;
 vec3 wide=(texture2D(bloom,q+vec2(.024,0.)).rgb+texture2D(bloom,q-vec2(.024,0.)).rgb)*.5;
 c+=lens.x*(.71*diffuse+.18*wide);
 c+=lens.z*vec3(.025,.075,.17)*pow(max(0.,1.-length(p-vec2(.03,.17))*2.25),4.);
 c*=1.-.68*r;
 c=c/(1.+.29*c);
 c=mix(vec3(dot(c,vec3(.22,.65,.13))),c,1.08);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(lens.w*22.),vec2(.06711,.005837))));
 c=pow(max(c,vec3(0.)),vec3(.454545))+(grain-.5)*.013;
 gl_FragColor=vec4(c,1.);
 }`,{src:s.texture,bloom:r.texture,lens:new It}),p=(_,m)=>{l.material=_,Wt.setRenderTarget(m),Wt.render(o,c)};return()=>{Wt.setRenderTarget(s),Wt.render(kr,Yc);let _=qe?.32:B>=124?.58:.83;p(f,r),u.uniforms.src.value=r.texture,u.uniforms.delta.value.set(5/n,0),p(u,a),u.uniforms.src.value=a.texture,u.uniforms.delta.value.set(0,4/e),p(u,r),d.uniforms.lens.value.set(_,qe?0:At*At,qe?0:ll,ol),p(d,null)}}function L2(){for(let n of["parcel","balcony"])for(let e=0;e<(n==="balcony"?3:4);e++)Nn(n+e,n,e%2*.5+.002,Ct(e/2)*.5+.004,.496,.492);[[0,478],[478,928],[928,1254]].forEach(([n,e],t)=>Nn("bank"+t,"cloudbanks",0,n/1254,1,(e-n)/1254)),V2(),Wt&&(R2(),X2(),Wc=P2());for(let n=0;n<3;n++)Nn("impact"+n,"impact",0,n/3+.004,1,.325);for(let n=0;n<4;n++)Nn("d"+n,"detail",n%2/2+.003,Ct(n/2)/2+.005,.494,.49);Nn("quill","wings",0,0,1,.53,!0),Nn("black","wings",0,.54,1,.46,!0),Nn("down","rail",0,0,1,.495),Nn("up","rail",0,.505,1,.495)}function as(n){M.save(),M.globalCompositeOperation="lighter",n(),M.restore()}function $e(n,e,t,i,s=1){qe&&(s*=.45),!(s<=0||t<=0)&&(M.save(),M.translate(n,e),M.globalCompositeOperation="lighter",Xt(0,0,t*.42,i,.41*s),M.scale(1,.075),Xt(0,0,t*1.5,i,.56*s),M.scale(1,.28),Xt(0,0,t*1.25,Ee,.76*s),M.restore(),it(n,e,t*.022,Ee,0,s))}function ci(n,e,t,i,s,r,a=0){M.save(),M.translate(n,e),M.rotate(a),Ge(-t*.5,-i*.5,t,i,s,r),M.restore()}function Si(n,e,t,i,s,r,a=1,o=1){t<=0||(M.beginPath(),M.arc(n,e,t,i,s),M.strokeStyle=r,M.globalAlpha=ie(o),M.lineWidth=a,M.stroke(),M.globalAlpha=1)}function Ls(n,e,t,i,s,r=.5){M.save(),M.translate(n,e),M.rotate(t*.38),M.globalCompositeOperation="lighter",it(0,0,i,s,.38,r*.71),it(0,0,i*1.12,s,.26,r*.51);for(let a=0;a<6;a++){let o=a*he/3+t*.13;Si(0,0,i*.94,o,o+.63,s,.86,r);let c=o+t*.5;for(let l=0;l<7;l++){let h=c+l*.041;Re(Te(h)*i,F(h)*i,Te(h)*i*(l?1.05:1.16),F(h)*i*(l?1.05:1.16),s,l?.4:1,r)}}M.restore()}function Yr(n,e,t,i,s,r,a=1,o=1){let c=t-n,l=i-e,h=je(1,$t(c,l)),f=ie(h/18,1,9),u=tn(h/5)+2;M.beginPath(),M.moveTo(n,e);for(let d=1;d<u;d++){let p=d/u,_=f*(oe(s+d*7)-.5)*F(he*p)*2;M.lineTo(n+c*p+l*_/h,e+l*p-c*_/h)}M.lineTo(t,i),M.strokeStyle=r,M.lineWidth=a*3,M.globalAlpha=.21*o,M.stroke(),M.lineWidth=a,M.globalAlpha=ie(o),M.stroke(),M.globalAlpha=1}function D2(n,e,t){let i=n/Pt,s=B3[Ct(n*20)]||0,r=ie((s-.24)*1.04);ll=.18+.32*r,ol=n;let a=qe?0:At**2;Vc=a*2.2*(F(n*117)+.53*Te(n*66)),Hc=a*1.45*F(n*133);let o=B>=92?1.085+.062*F(e*1.18):1.09+.034*F(n*.49);qe&&(o=1.05);let c=ie((240-O.x)*.039+5*F(n*.34),-12,12),l=ie((135-O.y)*.03+3*F(n*.54),-7,7);Nc("stage",o+.04*a,Vc+c,Hc+l,1,.47+.06*r);let h=ie(1-Ue(e+.05,4)*5)*(B>15?.8:.35);if(!qe&&h>.1){let f=122+252*oe(Ct(e+.05));as(()=>{Yr(f,0,f+28,150,Ct(n*9),we,.6,h*.52),Xt(f+21,72,160,"#5a9dff",.38*h)})}Hn(n,qe?.22:.84,B>=90&&B<96);for(let f=0;f<5;f++){let u=22+f*111+c,d=188+l+f%2*6;$e(u,d,21+8*F(f+n*.68),f%2?we:"#ff704f",.28+.23*r)}if(!qe&&B>=40&&B<88)for(let f=0;f<90;f++){let u=oe(f)*480,d=184+39*oe(f+53),p=ie(.61+.38*F(n*6+f)+r*.31);Ge(u,d,2+oe(f+127)*7,.36,f%4?we:"#ff636e",.33*p)}if(!qe)for(let f=0;f<50;f++){let u=oe(f),d=Ue(oe(f+77)*540-44*u*n,540)-30,p=Ue(oe(f+161)*303+u*n*126,303)-12;Re(d,p,d-6*u,p+u*16,"#9dc7ee",.24+u*.57,.21*u)}}function Un(n,e,t,i,s,r,a=1){M.save(),M.translate(n,e),M.rotate(bn(i-e,t-n));let o=$t(t-n,i-e),c=r*.5,l=M.createLinearGradient(0,-c*2,0,c*2);for(let[h,f]of[[0,"00"],[.24,"22"],[.36,"64"],[.48,"e8"],[.5,"ff"],[.52,"e8"],[.64,"64"],[.76,"22"],[1,"00"]])l.addColorStop(h,s+f);M.globalCompositeOperation="lighter",Ge(0,-c*2,o,4*c,l,a),Ge(0,-c*.07,o,c*.14,Ee,a*.74),M.restore()}function N2(n,e){for(let t of Oi)if(t.kind==="column")for(let i of t.list){let s=n-t.b;if(s<0||s>3.75)continue;let r=ie(s/2),a=s>3?ie(1-(s-3)*1.4):1;if(s<2){for(let o of[-1,1]){let c=i+o*(20+7*(1-r));Re(c,18,c,249,we,.65,.6,[2,3]),Re(i+o*20,248,i+o*20,248-228*r,we,.82,.94)}for(let o=0;o<25;o++){let c=Ue(e*142+o*9,236),l=i+17*F(o*.91);Re(l,247-c,l,248-c+6,we,.7,.46*r)}$e(i,242-5*r,r*40,we,r)}else{Un(i,12,i,249,we,36*a,a*.9);for(let o of[-1,1])Re(i+20*o,16,i+20*o,245,we,1.15,a),Yr(i,19,i+15*o,247,Ct(e*22)+i+o,Ee,1.1,a);$e(i,239,62*a,we,.83*a);for(let o=0;o<38;o++){let c=Ue(e*2+o*.119,1);ci(i+(oe(o)*2-1)*45*c,239-c*(1-c)*oe(o+1)*191,.7,2,we,1-c,o)}}}Ut==="B3"&&n>=3&&n<5&&(Ls(In.x,230,e,20+10*(5-n),ln),$e(In.x,229,38,ln));for(let t of Bi){let i=t.q,s=t.ghost?"#70a4c4":"#ff2349",r=t.x2-t.x1,a=t.y2-t.y1;if(!(n<t.b-2&&!(Ut.startsWith("B2")&&t.b===5))){if(i<0){let o=ie(1+i*.43),c=.34+.66*o;M.save(),M.translate(t.x1,t.y1),M.rotate(bn(a,r));let l=$t(r,a);Un(0,0,l,0,s,1+11*o,c*.77);for(let d of[-1,1]){Re(0,11*d,l,11*d,s,.6,c,[5,3]);for(let p=0;p<28;p++){let _=Ue(p/28+e*.47,1),m=p%4?2.5:5;Re(_*l,d*(11+m),_*l+2.5,11*d,s,.83,c)}}M.restore();let h=ie((O.x-t.x1)/(r||1)),f=t.x1+h*r,u=t.y1+h*a;Ls(f,u,-e*2,12+20*(1-o),ln,.8)}else if(i<2.75){let o=ie(1.42-i*.74);Un(t.x1,t.y1,t.x,t.y,s,11+6*o,o);let c=$t(r,a),l=a/c,h=-r/c;for(let f=0;f<33;f++){let u=(oe(f)-.5)*45,d=oe(f+4)*dt(i,1),p=(1-d)*.5*oe(f+39);Re(t.x-r*d+u*l,t.y-a*d+u*h,t.x-r*(d+p)+u*l,t.y-a*(d+p)+u*h,f%5===0?Ee:s,f%2?.36:1.2,o*.75)}if(i<1.4){for(let f of[-1,1]){M.beginPath();for(let u=0;u<48;u++){let d=u/47,p=(.35+.65*F(he*d))*f*8*F(18*d+e*14),_=Xe(t.x1,t.x,d)+p*l,m=Xe(t.y1,t.y,d)+p*h;u?M.lineTo(_,m):M.moveTo(_,m)}M.lineWidth=.66,M.strokeStyle="#ff7d98",M.globalAlpha=o*.79,M.stroke(),M.globalAlpha=1}$e(t.x,t.y,51,s,o)}}}}}function U2(n,e,t,i){let s=e*(1-se(t))*86;if(at(s)>69)return;let r=e<0?"#59afff":"#cf87ff";for(let a=-1;a<18;a++){let o=a*31+12,c=20*F(i*1.9+o*.006)+24,l=110+18*F(i*2+a),h=n+s+e*(4+3*Te(a+i*4)),f=bn(-e*l,c),u=$t(l,c),d=o-c*.5,p=h+l*e*.5;Jt(a%3?"black":"quill",d,p,u,39,se(t)*.74,f,!1,.78,23),t>.7&&(Re(o,h,o-c*.31,h+e*l*.31,r,.53,.8*t),it(o,h,1,r))}Un(0,n,480,n,r,5,t*.77),Re(0,n,480,n,Ee,.68,t)}function F2(n,e){for(let t of xi){let{x:i,y:s,w:r,h:a,g:o,live:c}=t,l=s-a/2,h=s+a/2;if(t.type==="plumes"){E2(t,e);continue}if(t.type==="box"){let f=c?1:o,u=c?Ee:we;if(r>480)for(let d of[-1,1]){let p=d<0?l:h;U2(p,d,f,e),Re(0,p,480,p,u,.68,.57,[4,4]),Re(0,p+d*3,480,p+d*3,u,.4,.5);for(let _=0;_<35;_++){let m=Ue(_*16+e*48*d,480);Re(m,p+4*d,m+3,p,u,.84,.85)}}else{let d=ie((6-n)/5),p=i-r/2,_=i+r/2,m=c?0:d*120;for(let g of[-1,1]){let S=i+g*(r*.5+m),C=s+g*(a*.5+m*.67);Un(S,0,S,270,we,6,c?1:.64),Un(0,C,480,C,we,6,c?1:.64);for(let T=0;T<10;T++){let w=(T-4.5)*32+135;Jt("quill",S+g*52,w,94,23,.72,g>0?he:0,!1,.85,24)}}c&&(Ge(0,0,480,l,Sn,.4),Ge(0,h,480,270,Sn,.45),Ge(0,l,p,a,Sn,.45),Ge(_,l,480-_,a,Sn,.45)),Es(i,s,r,a,u),Ls(i,s,e,a*.5+m*.5,u,.64),t.id===1&&B!==114&&B!==119&&(Es(ws.x,ws.y,r,a,rt,.89),yt("\u2161",ws.x,ws.y,6,rt,"center")),t.id&&yt(t.id===2?"\u2161":"\u2160",i,s,7,Ee,"center",.85)}}else if(t.type==="wall"){if(c)for(let[f,u]of[[l,-1],[h,1]]){Un(i,f,i,f+u*238,"#bb92ff",19);for(let d=0;d<2;d++)Yr(i,f,i,f+u*225,Ct(30*e)+d,Ee,.8,.8);$e(i,f,22,"#b883ff");for(let d=0;d<8;d++)Jt("quill",i+53,f+u*(d*24+12),110,18,.94,he+u*.17,!1,1,45)}Es(c?i:451-t.id*26,s,16,a,we),c||yt(String(t.id+1),451-t.id*26,s,6,Ee,"center")}else $e(i,s,85,rt,.88),Ls(i,s,e,30,rt,1),Es(i,s,88,68,rt),Es(i,s,84,64,Ee),yt(Di?"\u5DF2\u63A5\u5730":"\u63A5 \u5730",i,s-24,7,rt,"center"),Re(O.x,O.y,i,s,rt,1,1,[2,3]),it(i,s,10+F(e*6)*3,rt,.8)}if(Ut.startsWith("C3"))for(let t=1;t<Pi.length;t++){let i=Pi[t-1],s=Pi[t],r=(n-5)*3-t+1,a=r>=0&&r<1.45&&n<7;if(r>=1.45)continue;let o=a?"#ff473f":n<3?rt:ln;a?(Un(i.x,i.y,s.x,s.y,o,19),$e(s.x,s.y,24,o),it(s.x,s.y,10,o,.7)):(Re(i.x,i.y,s.x,s.y,o,1,.9,[2,1]),it(s.x,s.y,3,o,.7))}}function O2(n,e,t){let i=se((n-313)/.57),s=n-Ve(123),r=.81+.19*i+.013*Te(n*5)+je(0,s)*.31,a=(1-se(s/.49))*i,o={x:e-5,y:t+15,rx:r*157,ry:r*107,a};if(a>0){M.save(),M.translate(o.x,o.y),M.scale(o.rx,o.ry);let c=M.createRadialGradient(0,0,0,0,0,1),l=n<315?1:.52;if(c.addColorStop(0,"#473fce00"),c.addColorStop(.68,"#438eff06"),c.addColorStop(.91,"#7791ff35"),c.addColorStop(.98,"#78deff69"),c.addColorStop(1,"#9fffffd9"),M.beginPath(),M.arc(0,0,1,0,qn),M.fillStyle=c,M.globalAlpha=a*l,M.fill(),M.clip(),!qe)for(let h=-11;h<12;h++)for(let f=-8;f<9;f++){let u=h*.094+Ue(n*.054,.094),d=f*.155+h%2*.0775+Ue(n*.045,.155),p=$t(u,d);if(p<.69||p>1.1)continue;let _=ie((p-.69)*3.6)*a*(.55+.45*Te(3*n+d*7+u*9));M.beginPath();for(let m=0;m<6;m++){let g=m*he/3;M.lineTo(u+.061*Te(g),d+.0845*F(g))}M.closePath(),M.lineWidth=.0029,M.globalAlpha=_*.42,M.strokeStyle="#83e9ff",M.stroke(),oe(h*21+f)>.76&&(M.globalAlpha=_*.2,M.fillStyle="#b1f3ff",M.fill())}M.restore(),M.save(),M.translate(o.x,o.y),M.scale(1,o.ry/o.rx),it(0,0,o.rx,"#a7f9ff",.69,a*.86);for(let h=0;h<10;h++){let f=n*.35+qn*h/10;Si(0,0,o.rx+3,f,f+.49,h%2?"#8a93ff":we,.49,.64*a),Si(0,0,o.rx-2,-f,-f+.14,Ee,.8,a),ci(Te(f)*(o.rx+3),F(f)*(o.rx+3),2.5,2.5,we,a,f+he/4)}M.restore(),n<315&&($e(o.x-o.rx,o.y,120,we,.92*a),$e(o.x,o.y-o.ry,153,"#989eff",a))}if(s>=0&&s<1.14)for(let c=0;c<(qe?26:138);c++){let l=oe(c)*qn,h=1+s*(.22+oe(c+9)*.89),f=e+Te(l)*149*h,u=t+14+F(l)*109*h+71*s*s;ci(f,u,3+10*oe(c+129),1+3*oe(c+90),c%3?we:Ee,1-s/1.14,l+s*11)}return s<0?o:null}function B2(n,e){let t=(e.x-n.x)/n.rx,i=(e.y-n.y)/n.ry,s=$t(t,i),r=bn(i,t)+.155*F(e.id*2.1)+(e.id%2?1:-1)*.43*(1-ie(at(s-1)*2.7));return{x:n.x+n.rx*Te(r),y:n.y+n.ry*F(r),a:r,inside:s<=1}}function z2(n,e,t,i){let s=1-t,r=e.x,a=e.y,o=s*(qe?.43:.94);M.save(),M.translate(n.x,n.y),M.scale(1,n.ry/n.rx),Si(0,0,n.rx,e.a-t*.37-.06,e.a+t*.37+.06,we,5*s+.66,o),Si(0,0,n.rx+1,e.a-.14,e.a+.14,Ee,1.6,o),M.restore(),M.save(),M.translate(r,a),M.rotate(e.a),M.scale(.32,1),it(0,0,7+t*30,Ee,1,o),it(0,0,6+t*21,we,2,o),M.restore(),$e(r,a,56,we,o);for(let c=0;c<9;c++){let l=e.a+2.6*(oe(c+1)-.5),h=t*(12+21*oe(c*3));Re(r+Te(l)*h,a+F(l)*h,r+Te(l)*(h+9),a+F(l)*(h+9),c%2?rt:Ee,.86,o)}}function pf(n){let e=(i,s)=>ie(n-i,0,s-i);if(n<313){let s=Ve(90)-.44;return ie(1-(n-28-e(Ve(32),Ve(40)))/(s-28-(Ve(40)-Ve(32))))}if(n<315)return se((n-313.47)/1.27);let t=Ve(124)-.18;return ie(1-(n-315-e(396.92,Ve(116)))/(t-315-(Ve(116)-396.92)))}var er=[],Xc=-1;function k2(){er=[],Xc=-1}function G2(n){let e=Ct((n-.546)*4/Pt);if(e!==Xc){if(Xc=e,n<28||B>=32&&B<40||B>=90&&n<313||B===115&&!bt||B>=123){er.length=0;return}er.push({id:e,t:n,x:O.x,y:O.y,focus:O.slow}),er.length>9&&er.shift()}}function mf(n,e,t,i=null){if(!er.length)return;let s=bt===2,r=qe?.68:s?.71:1,a="#ff8e21";M.save(),M.globalCompositeOperation="lighter";let o=0;for(let u of er){let d=i?B2(i,u):null,p=d?d.x:e,_=d?d.y:t,m=bn(_-u.y,p-u.x),g=$t(p-u.x,_-u.y),S=ie(g/690,.19,.62),C=n-u.t;if(C>S+.21||C<0)continue;let T=Te(m),w=F(m),A=qe||s?1:u.id%2===0?2:1;for(let b=-A;b<=A;b++){if(!b&&u.id%2)continue;let U=(C-at(b)*.012)/S;if(U<=0||U>1)continue;let D=(u.focus?.43:1)*b*(.68+.32*F(u.id*.7))*dt(1,g/120)*(u.id%2?52:36),G=b*4*(1-U)+D*F(he*U)*(.9-U*.39),J=U*(.92+.08*U),I=u.x+(p-u.x)*J-G*w,q=u.y+(_-u.y)*J+G*T;if($t(I-O.x,q-O.y)<12||i&&$t((I-i.x)/i.rx,(q-i.y)/i.ry)<1!==d.inside)continue;let Q=m+bn(D*(he*Te(he*U)*(.9-U*.39)-.39*F(he*U))-4*b,g*(.92+.16*U)),H=r*dt(1,U*6)*(b?.81:.97);M.save(),M.translate(I,q),M.rotate(Q);let ae=ie(g*.08,7,21);M.globalAlpha=.63*H,M.fillStyle=a,M.beginPath(),M.moveTo(-ae,0),M.lineTo(-1,-1.01),M.lineTo(3,0),M.lineTo(-1,1.01),M.closePath(),M.fill(),Re(-ae*.47,0,2,0,"#ffe999",.7,H),Re(-2,0,3,0,"#fffcea",1.14,H),qe||Xt(0,0,4.3,a,.42*H),M.restore()}let x=(C-S)/.173;if(x>=0&&x<=1){if(i){z2(i,d,x,n);continue}o=je(o,1-x);let b=p+9*F(u.id*7.5),U=_+11*Te(u.id*3.68);for(let P=0;P<7;P++){let D=P*2.4+u.id*1.7,G=(5+19*oe(u.id*7+P))*x;Re(b+Te(D)*G,U+F(D)*G,b+Te(D)*(G+7),U+F(D)*(G+7),P%2?rt:a,.87,r*(1-x))}}}M.restore();let c=Ue((n-.546)*4/Pt,1),l=bn(t-O.y,e-O.x);for(let u of[-1,1]){let d=O.x+Te(l)*10-F(l)*u*7,p=O.y+F(l)*10+Te(l)*u*7;ci(d,p,4,1.15,"#fffbb0",r,l),$e(d,p,10*(1-c),a,.72*r)}let h=e,f=t;if(!i&&$t(h-O.x,f-O.y)>29){let u=13+2*o;for(let d=0;d<4;d++)Si(h,f,u,d*he/2+n*.72,d*he/2+n*.72+.72,rt,.6,.78*r);$e(h,f,15+o*25,a,.68*r),it(h,f,1.2+1.2*o,Ee,0,r)}}function ed(n){let e=pf(n),t=je(e,pf(n-.77)),i=n>=313&&n<315,s=n>=313&&n<Ve(123),r=1-Ue((n-.546)*2/Pt,1),a=4.2,o=144,c=15.2,l=192;M.save(),M.translate(o,c),M.transform(1,0,-.38,1,0,0),Ge(-1,-1,l+2,a+2,"#020913",.91),Ge(0,0,l,a,"#263349",.94),Ge(0,0,l*t,a,"#ffb871",.9);let h=M.createLinearGradient(0,0,l*e,0);h.addColorStop(0,s?"#663ae5":"#b81844"),h.addColorStop(.73,s?"#4e94ff":"#ff3a59"),h.addColorStop(1,s?"#6efaff":"#ff8464"),Ge(0,0,l*e,a,h),Ge(0,0,l*e,.64,"#ffe0b6",.85);for(let f=1;f<10;f++)Ge(l*f/10-.42,0,.84,a,"#0e101d",.81);e>0&&Ge(l*e-.74,-.35,.84,a+.7,Ee,.93),M.restore(),yt("BOSS HP",139,17.3,4.7,"#ffcdbe","right"),yt(Math.ceil(e*100)+"%",340,17.3,4.85,"#ffeadc"),e>0&&$e(o+l*e,17.2,(9+r*7)*(i?3:1),s?we:"#ff584e",.42+.44*r),s&&yt("\u62A4\u76FE",112,17.3,4.9,we,"right"),B>=90&&n<313&&yt("\u4FE1\u53F7\u4E2D\u65AD",240,9.2,6,ln,"center"),i&&yt("\u91CD \u6784",240,24.8,5.1,we,"center")}function td(n,e){let t=B<32?0:n<313?1:2,i=["01   \u6797 \u9701","02   \u6797 \u9701  \xD7  \u8BB8 \u91CE","03   \u5F52 \u9E20"][t],s=qc[B]?.[0]||"",r=Ut.slice(0,2),a=M.createLinearGradient(0,0,0,270);for(let[l,h]of[[0,"ee"],[.101,"00"],[.876,"00"],[1,"e8"]])a.addColorStop(l,"#020715"+h);Ge(0,0,480,270,a);let o=t===0?we:t===1?"#ff7581":"#c6a4ff";for(let l=0;l<wf();l++)M.save(),M.transform(1,0,-.3,1,11+l*8.7,9),Ge(0,0,7,4.4,l<O.hp?rt:"#415168"),M.restore();for(let l=0;l<6;l++)Ge(10+l*7.35,16,6,1.4,l<O.energy?we:"#4b5a69");yt(O.energy===6?"E  \u653E\u7535":"",58,17,4.2,we),oi(n)&&(i="02   \u6797 \u9701   /   \u7275 \u4E1D"),yt(i,240,9,5.8,Ee,"center"),ed(n);for(let l of[-1,1])for(let h=0;h<4;h++)ci(240+l*(44+5*h),9,2,2,h<=Ct(e/2)?o:"#527083",1,he/4);yt(Fi(n),371,12,6,"#b0c3d1","right"),yt("\u2726  "+(B>=116?"\u7EC8\u66F2   /   ":"")+(n<28?"\u7B2C\u4E03\u7AD9":oi(n)?n<Ve(76)?"\u7275\u4E1D  /  \u60AC\u96E8":n<Ve(78)?"\u7275\u4E1D  /  \u5BF9\u6298":"\u7275\u4E1D  /  \u53CC\u6298":Wr(B)?"\u4E09\u8FDE\u7FBD":nh[bt]||Y3[r]||s),10,258,6.3,Ee);let c={A1:B<8?"\u6CBF\u7740\u6247\u9762\u7684\u7A7A\u9699\u79FB\u52A8":"\u9519\u5F00\u6CE2\u6D6A\u96E8\u5E18",A2:"\u5BFB\u627E\u82B1\u74E3\u4E4B\u95F4\u7684\u7A7A\u9699",A3:"\u79BB\u5F00\u84C4\u5149\u7684\u96E8\u67F1",B1:"\u8BA9\u5F00\u7EA2\u7EBF\uFF0C\u8DDF\u5165\u5C3E\u6D41",B2:"\u5F53\u5FC3\u7B2C\u4E8C\u6B21\u6298\u8FD4",B3:"\u8EB2\u5F00\u843D\u70B9\uFF0C\u5411\u4E0A\u7A7F\u8FC7\u6C34\u6247",B4:"\u4E24\u6B21\u51B2\u649E\uFF0C\u7559\u610F\u659C\u7EBF",C1:"\u7559\u5728\u53CC\u7FFC\u4E4B\u95F4",C2:"\u7A7F\u8FC7\u4E24\u9053\u79FB\u52A8\u7684\u7F3A\u53E3",C3:e<3?"\u6B63\u5728\u8BB0\u5F55\u4F60\u7684\u8DEF\u7EBF":"\u79BB\u5F00\u521A\u624D\u7684\u8DEF\u7EBF",C4:"\u5148\u5165\u767D\u6846\uFF0C\u518D\u79FB\u5411\u91D1\u6846"}[r];(B===8||B===9)&&(c="\u6CBF\u7740\u6247\u9762\u7684\u7A7A\u9699\u79FB\u52A8"),B===123&&(c="\u98DE\u5230\u91D1\u6846\u5185\u5B8C\u6210\u63A5\u5730"),B===115&&(c="\u6700\u540E\u516B\u53E5\uFF0C\u5411\u53F3\u9760\u8FD1"),B===38&&(c="\u51B2\u8FC7\u7684\u5730\u65B9\uFF0C\u96E8\u4F1A\u6D88\u5931"),(B===37||B===38)&&c&&(c="\u9884\u6F14  \xB7  "+c),Wr(B)&&(c="\u4E09\u8FDE\u7FBD\u3000\u6CBF\u7740\u4E09\u9053\u7F3A\u53E3\u79FB\u52A8"),n>=313&&n<315&&(c="\u62A4\u76FE\u5C55\u5F00"),n<28&&(c=["\u65B9\u5411\u952E / WASD\u3000\u81EA\u7531\u79FB\u52A8","\u53EA\u6709\u80F8\u524D\u9EC4\u70B9\u4F1A\u53D7\u4F24","\u6309\u4F4F Shift \u6162\u79FB","\u7A7A\u683C\u95EA\u907F\u3000\u6EE1\u7535\u6309 E \u653E\u7535","\u5979\u62AC\u8D77\u624B\u4E86"][ie(B-3,0,4)]),oi(n)&&(c=n<Ve(78)?"\u4E1D\u7EBF\u7EF7\u7D27\u65F6\uFF0C\u5B50\u5F39\u4F1A\u6CBF\u7BAD\u5934\u8F6C\u5411":"\u6CE8\u610F\u7B2C\u4E8C\u6B21\u8F6C\u5411"),yt(e2[bt]||c||" ",240,258,5.6,Ee,"center",.93),yt("\u64E6\u5F39  "+String(tr.graze).padStart(4,"0"),467,257,6.2,rt,"right"),Gr>2&&Vr>0&&yt(Gr+"  CHAIN",464,247,5,we,"right",ie(Vr*3))}function nr(n,e,t,i,s){if(!(qe||e<=0))for(let r=0;r<48;r++){let a=qn*oe(r+18),o=Ue(n*2+oe(r+315),1),c=103+o*225;Re(t+c*Te(a),i+c*F(a)*.65,t+(c+70)*Te(a),i+(c+70)*F(a)*.65,s,r%2?.55:1.43,e*(.14+.45*oe(r+11))*o)}}function V0(n,e,t){if(e<=0||e>=1)return;let i=dt(se(e*6),se((1-e)*5)),s=69*i,r=140*(1-i)*(e<.5?1:-1)+15-32*e,a=[we,ln,we][n];M.save(),M.translate(240,126),M.rotate(-.094),M.beginPath(),M.rect(-260,-s,520,2*s),M.clip(),M.drawImage(Yn["impact"+n],-300+r,-100,600,200),M.restore();for(let o of[-1,1])Un(-9,149+o*s,489,102+o*s,a,3.6,i);nr(sh,i,240,135,Ee),yt(t,301+r,149+s*.4,13,Ee,"center",i)}function V2(){let n=[0,390,793,1254],e=[0,448,833,1254];for(let t=0;t<9;t++){let i=Ct(t/3),s=t%3;Nn("rise"+t,"rise",e[s]/1254,n[i]/1254,(e[s+1]-e[s])/1254,(n[i+1]-n[i])/1254,!0)}}function H0(n,e,t,i){M.save(),M.translate(n,e),M.scale(1,.139),it(0,0,t,we,.82,i*.61),Si(0,0,t*.84,.28,2.75,Ee,1.64,i*.57),M.restore()}function H2(n,e,t){let i=[0,13.67,15.84,17.57,19.96,20.91,21.72,23.42,25.29],s=i.findLastIndex(w=>w<=n),r=ie((n-i[s])/.39),a=zr/143,o=[90,101,111,111,113,123,143,143,143][s],c=se((n-24.7)/2.97),l=se((n-27.57)/.43),h=F(n*3.8)+.41*F(n*7),f=s<3?F(19*n)*(.28+.65*ie(Te(n*4.5))):0,u=a*(o+(s<6?h+f*1.8-.95*(1-r):0)),d=Xe(342+[8,1,0,0,-2,-4,-2,2,0][s]*a+F(n*1.7)*.39,e,c),p=213.4,_=Xe(p,t+u*.5,c),m=F(n*2)*.012+f*.012-(1-r)*.028,g=_-u*.5,S=Yn["rise"+s],C=u*S.width/S.height;M.save(),M.translate(d,p+1),M.scale(.29,.046);let T=M.createRadialGradient(0,0,2,0,0,86);T.addColorStop(0,"#020811ed"),T.addColorStop(1,"#06142400"),Ge(-90,-90,180,180,T,.93*(1-c*.84)),M.restore(),M.save(),M.beginPath(),M.rect(0,p,480,50),M.clip();for(let w=0;w<32;w++){let A=S.height*(1-(w+1)/32),x=w*u/32,b=p+x*.53+je(0,p-_)*.5;M.globalAlpha=.39*ie(1-x/16)*(1-c*.6),M.drawImage(S,0,A,S.width,S.height/32,d-C*.5+F(9*n-w*.78)*.37,b,C,u/57)}M.restore();for(let w=0;w<6;w++){let A=Ue(n*.71+w*.34,1);H0(d+F(w*2)*7,p+w%2*1.1,1+A*(8+w*1.1),.64*(1-A))}if(Xt(d,g,21,we,.08+.045*F(n*2)),Jt("rise"+s,d,g,C,u,1-l,m,!1,1.18,8),l>0){let w=Ue(Fa(n),1)*8,A=se(ie(dt(Ue(w,4),2.46-Ue(w,4))*2.3));Vn(1,e,t,zr,l*A),Vn(2,e,t,zr,l*(1-A))}if(s<4){let w=d+C*[-.326,-.32,-.29,-.272][s],A=_-u*[.425,.586,.72,.882][s];for(let x=0;x<2;x++){let b=Ue(n*.93+x*.5,1),U=se((b-.18)*1.58),P=w+x*1.23,D=Xe(A+1.2,p,b*b*1.62);b<.78?Re(P,D-.46-U*.84,P-.18,D+.31,"#c9ecff",.45,.88):H0(P,p,(b-.78)*36,(1-b)*4)}s===3&&($e(w,A,8,we,.53+.21*F(4*n)),Re(w-.74,A,w+.56,A-.22,Ee,.49,.94))}if(s>=4&&s<=6){let w=ie((n-i[s])/.64);H0(d-4,p,2+w*16,1-w);for(let A=0;A<13;A++){let x=d-4+w*(oe(A)-.5)*21,b=p-F(he*w)*oe(13+A)*4.6;Re(x,b,x+.44,b+1.2,we,.55,1-w)}}if(s>=7){let w=s===7?d-.45*C:Xe(d-.48*C,e-4.4,l),A=s===7?_-.6*u:Xe(_-.82*u,t-2.4,l),x=se((n-23.4)/4.5);$e(w,A,5+10*x,we,.83);for(let b=0;b<36;b++){let U=Ue(b*.191+n*.68,1),P=oe(b+3)*41;Re(w+(oe(b)-.36)*P*.45*U,A+(7+P*.45)*U,w+(oe(b)-.36)*P*.45*U,A+(7+P*.45)*U+1,we,.48,(1-U)*x)}Ls(d,g,n,8+10*x,we,.32*x)}if(n>=27.52){let w=se((n-27.52)/.48);$e(Xe(d-C*.47,e-4.4,w),Xe(_-u*.8,t-2.4,w),21*w,we,.86*w),H0(d,p,w*27,.73*F(he*w))}n<11.35&&Ge(0,0,480,270,Sn,ie((11.35-n)/.51)),jf(n),td(n,Ue(Fa(n),1)*8)}function W2(n,e,t){let i=F(n*1.85),[s,r]=J0(n);if(e<3){Z2(n,e);return}if(B>=32&&B<37){Y2(n,e);return}if(B>=90&&n<313){J2(n,90+(n-Ve(90))*2/(313-Ve(90))),ed(n);return}if(D2(n,e,t),(B>=92||n>=313)&&$0(n,307,115,.26+.14*F(e*he),.7),B===115&&!bt){Ua(n,.83),V0(2,ie((n-396.92)/(Ve(116)-396.92)),"\u6700 \u540E \u7684 \u547C \u5438");return}if(n<28){H2(n,s,r);return}if(B<32){if(B>=28&&B<31)for(let h=0;h<12;h++)ai(s+17+oe(h)*8,r-28-oe(h)*24,1.5,1.5,ln,oe(h));let a=Ue(t,4),o=se(ie(dt(a,2.46-a)*2.3)),c=F(a*he/2),l=se((n-28)/1.33);if(Vn(1,s+c*4*l,r-c*5*l,Xe(zr,145,l),o,.05*i*l),Vn(2,s+c*4*l,r-c*5*l,Xe(zr,136,l),1-o,.05*i*l),Ls(s,r,n,18+52*l,we,.36),$e(s-Xe(4.4,24,l),r-Xe(2.4,13,l),15+27*l,we,.74),B===3){V0(0,ie(t/6.7),"\u6797 \u9701    /    \u96E8 \u5E55"),Ds(16*(1-se((t-6)/2)));return}}else if(B<90&&bt!==2){B===37&&t<2&&(Vn(0,s,r,135,1-t/2),r+=10);let a=se((e-88)/2),o=se((e-37)*4);if(r+=a*51,Ls(s,r,n,61,we,.36),oi(n)){let h=rh(n);Vn(3,s,r,h.h,1,h.a)}else $e(s-32,r-33,33,we,.51),Vn(3,s,r,124,(B===37?o:1)*(1-.56*a),a*.6);if(B>=88)for(let h=0;h<360*a;h++)ai(s+F(h)*42,r-Ue(n*70+h*7,132),1.4,1.4,we,.9);let c=bt===1&&Gc(n)?Gc(n):is?{...is}:{x:306+44*F(n*1.7),y:112+59*Te(n),h:51,flip:!1,a:0},l=Bi.at(-1);if(l&&l.q>1&&t>l.b+l.d+.52){let h=se((t-l.b-l.d-.52)/1.27);c.x=Xe(ie(l.x2,29,451),s-40,h),c.y=Xe(l.y2,r+52,h)-88*F(h*he),c.y=ie(c.y,21,238),c.flip=c.x<s-30,c.active=h>.04&&h<.94,c.h=c.active?32:46,c.ghost=!0,c.a=.22*Te(h*he)}if(B===37&&t<2&&(c={x:Xe(s+18,28,o),y:Xe(r-30,O.y,o),h:44,flip:!1,a:0}),B>=88&&(c={x:Xe(41,s-14,a),y:Xe(210,r,a),h:54,flip:!0,a:0,active:a>.22&&a<.92,ghost:!0}),oi(n)&&(c={x:s+46+3*F(n*1.67),y:r+23+4*Te(n),h:44,flip:!1,a:.08*F(n),active:!1,ghost:!0}),w2(s+16,r-17,c.x,c.y,n),bt!==1&&c.active&&!c.ghost&&nr(n,.64,c.x,c.y,ln),c.active)for(let h=3;h>0;h--)Vn(5,c.x+(c.flip?-1:1)*h*14,c.y,c.h,.13,c.a,c.flip);if(Vn(c.active?5:4,c.x,c.y,c.h,c.ghost?.63:1,c.a,c.flip),B>=37&&B<39&&Ge(0,0,480,270,Sn,.16*(1-o)),B===39){V0(1,ie(t/6.9),""),yi("\u300C\u6211\u8DD1\u4E00\u8D9F\u3002\u4F60\u5728\u8FD9\u513F\u7B49\u6211\u3002\u300D","\u8BB8 \u91CE",F(t*he/8)),Ds();return}}else{let a=ie((n-313)*1.85),o=339+12*i+21*F(e*he)+173*(1-a),c=340+28*F(n*.8)+Vc,l=102+14*Te(n*1.7)+Hc;B>=116&&(c-=18*se((e-116)/6),l-=13,Ua(n,.5)),Jt("dove",c,l,o,0,a,-.06+.064*F(n*2.3),!1,Ut.startsWith("C")?.91:1,4),$e(c-155,l+40,45,we,.49);for(let f=0;f<65;f++){let u=Ue(n*.45+oe(f),1);ai(Xe(oe(20+f)*620-65,c,u),Xe(oe(f+4)*360-50,l+44,u),1.1,.7,Ee,.9)}n<313.64&&(nr(n,1-a,285,119,Ee),V0(2,ie((n-313)/.64),"\u5171 \u751F \u7EC8 \u5F62   /   \u5F52 \u9E20"));let h=O2(n,c,l);B<123&&mf(n,c,l,h),bt||F2(t,n)}if(B>=4&&B<90&&mf(n,s-6,r-9+(B>=88?se((e-88)/2)*51:0)),oi(n)&&v2(n),bt?d2(n):N2(t,n),jf(n),bt===2&&l2(),td(n,t),B===8||B===40||B===116){let a=ie(1-(n-Ve(B))/.28);Ge(0,0,480,270,Ee,qe?0:.27*a)}B===8&&yt("\u79FB\u52A8\u3000WASD    /    \u6162\u901F\u3000Shift    /    \u95EA\u907F\u3000\u7A7A\u683C    /    \u653E\u7535\u3000E",240,225,6.8,Ee,"center",F(t*he/8))}var Da=[[152,0,"\u540E\u8857\u3000/\u3000\u6D3E\u9001\u4E2D","\u300C\u60A8\u62FF\u597D\u3002\u2026\u2026\u51FA\u592A\u9633\u4E86\u3002\u300D"],[156,1,"\u516D\u697C\u3000/\u3000\u9633\u53F0","\u70DF\u7070\u843D\u4E86\u4E00\u622A\uFF0C\u5979\u4E5F\u6CA1\u5BDF\u89C9\u3002"],[160,2,"\u5E02\u7ACB\u533B\u9662\u3000/\u300007 \u5E8A","\u300C\u5618\uFF0C\u542C\u3002\u300D"],[161,3,"\u4F4F\u9662\u90E8","\u7A97\u6237\u4E00\u6247\u63A5\u4E00\u6247\u5730\u6253\u5F00\u3002"],[165,4,"\u591C\u73ED\u63A5\u7EBF\u5BA4","\u5979\u5728\u5730\u56FE\u4E0A\uFF0C\u91CD\u65B0\u5199\u4E0B\u7B2C\u4E03\u7AD9\u3002"],[169,5,"\u8DE8\u6C5F\u9AD8\u67B6","\u963F\u79BE\u7EC8\u4E8E\u770B\u6E05\uFF0C\u94A5\u5319\u4E0A\u523B\u7740\u4E00\u884C\u5C0F\u5B57\u3002"],[173,6,"\u7B2C\u4E03\u7AD9\u3000/\u3000\u540E\u8857","\u7B2C\u4E00\u8F86\u6551\u63F4\u8F66\uFF0C\u505C\u5728\u4E86\u8FD9\u91CC\u3002"],[177,7,"17 \u53F7\u3000/\u3000\u6797\u9701\u3000\u8BB8\u91CE","\u6536\u4EF6\u4EBA\u3000\u3000\u5148\u5230\u5BB6\u7684\u90A3\u4E00\u4E2A\u3002"],[181,8,"\u96E8\u505C\u4EE5\u540E",""]],Wn;function X2(){if(!Wt)return;let n=new Uint8Array(256*256*4);for(let t=0;t<n.length;t++)n[t]=Ct(254*oe(t+83));let e=new qs(n,256,256,kn);e.wrapS=e.wrapT=vr,e.magFilter=e.minFilter=on,e.needsUpdate=!0,Wn=new fn(Fr,new Dn({uniforms:{map:{value:e},state:{value:new It},pivot:{value:new ut}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy*2.,0.,1.);}",fragmentShader:`
 varying vec2 q;
 uniform sampler2D map;uniform vec4 state;uniform vec2 pivot;
 float noise(vec2 p){
 vec2 s=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return texture2D(map,(s+f+.5)/256.).r;
 }
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
 float fbm(vec2 p){
 float f=.0,g=.52;
 for(int j=0;j<5;j++){f+=noise(p)*g;p=mat2(1.62,-1.23,1.23,1.62)*p+32.41;g*=.52;}return f;
 }
 void main(){
 float time=state.x,power=state.y,pull=state.z,dawn=state.w;
 vec2 p=(q-pivot)*vec2(1.78,1.);
 float d=length(p);
 vec2 st=p*vec2(1.,1.55);
 float z=length(st);
 float th=atan(st.y,st.x);
 vec2 field=turn(.93*log(.07+z)+time*.16)*st*3.;
 float f=fbm(field+fbm(field*1.8-time*.17)*.78+time*.08);
 float stratus=fbm(p*4.+time*.08+f);
 float cloud=smoothstep(.2,.79,f*1.22-.19*stratus);
 float a=th+4.4*log(z+.1)+time*.96;
 float stream=pow(max(0.,cos(3.*a+.42*f)),9.);
 float thread=pow(max(0.,cos(3.*a+f*.45)),120.);
 float streak=pow(max(.0,sin(41.*z-6.*a+16.*f)),9.);
 float spiral=(stream*.46+thread*.82+streak*.23)*cloud;
 float gate=smoothstep(.027,.14+.21*(1.-pull),z);
 vec3 ice=vec3(.015,.25,.68),pink=vec3(.78,.06,.17);
 vec3 c=mix(ice,pink,.5+.5*sin(a*2.+1.8));
 vec3 l=c*(spiral*1.8+cloud*cloud*.36)*(.45+pull)*gate;
 l+=vec3(.21,.53,1.)*(.6+.5*f)*(.009/(d+.016)+.21*cloud);
 float corona=exp(-abs(z-.094-.33*(1.-pull))*31.);
 l+=vec3(.26,.8,1.)*corona*(.25+stream+streak*.42)*pull;
 l+=vec3(.9,.8,1.)*.0023/(.0025+abs(p.y))*exp(-d*3.)*pull;
 float shafts=pow(noise(vec2(th*41.+time*.16,7.)),3.);
 vec3 light=vec3(1.,.51,.15)*(.22+.8*shafts+.4*stratus)*exp(-d*2.9);
 light+=vec3(1.,.41,.1)*.006/(abs(p.y)+.006)*exp(-abs(p.x)*3.);
 float fade=smoothstep(.12,.46,stratus+f*.3);
 vec3 m=mix(l,light,dawn);
 gl_FragColor=vec4(m,power*fade*(.72+.22*pull));
 }`})),Wn.frustumCulled=!1,Wn.renderOrder=.5,Wn.visible=!1,kr.add(Wn)}function $0(n,e,t,i,s=0,r=0){if(!Wn||qe){Xt(e,t,138,r?"#ffaa48":we,i*.23);return}Wn.visible=i>.01,Wn.material.uniforms.state.value.set(n,ie(i),ie(s),r),Wn.material.uniforms.pivot.value.set(e/480,1-t/270)}function As(n,e,t,i,s=1,r=!1){if(i<.01)return;let a=qe?100:610;for(let o=1;o<a;o++){let c=.13+Ue(o*.0619-n*.11*s,1),l=(oe(o)-.5)*548,h=(oe(o+711)-.5)*275,f=e+l/c,u=t+h/c;if(f<-12||f>492||u<-12||u>282)continue;let d=(.14+.44*oe(o+35))/c,p=d+dt(24,at(s)*.009*$t(l,h)/(c*c));ai(f,u,p,d,r?o%3?"#ffd898":Ee:o%4?"#a7eaff":Ee,(.36+.61*oe(o+937))*i,bn(h,l),!1,100-c*110)}}function nd(n,e,t,i,s,r,a=1){if(r<.01)return;let o=qe?220:1040;for(let c=0;c<o;c++){let l=c%2,h=oe(c),f=Ue(h+s*.14,1),u=i*(.03+.97*f),d=s*2.48+f*8.9+l*he+.23*(oe(c+623)-.5),p=F(d)*.5*f,_=1/(1-.65*p),m=e+Te(d)*u*_,g=t+F(d)*u*.38*_+F(n+h*7)*7*f,S=d+.9;ai(m,g,(.6+a*3.8*f)*_,.32+.54*oe(c+51),l?c%5?"#ff567c":"#ffd09c":c%7?"#42dfff":Ee,r*(.43+.54*oe(c+97)),S,!1,p*210)}}function gf(n,e,t,i,s,r){let a=F(i)*.22,o=n+r*t*.38,c=e+t*(a-.48),l=bn(c-e,o-n);for(let h=18;h>=0;h--){let f=h/18,u=ie((s-f)*6),d=-1.21+f*1.77+a+.145*F(i-f*1.72),p=t*(1.07-f*.49+.05*Te(h*1.7)),_=Xe(o,n,f*.7),m=Xe(c,e,f*.73),g=_+r*Te(d)*p*.5+r*u*t*(1.44-f),S=m+F(d)*p*.5+u*t*(1.53+f),C=r>0?d:he-d;Jt(h%4===1?"quill":"black",g,S,p,p*.23,1-u,C+u*r*1.2,!1,1.13,h)}Jt("black",(o+n)/2,(c+e)/2,t*.86,t*.18,1-s,l,!1,.86,18)}function Ua(n,e,t=!1){for(let i=0;i<12;i++){let s=oe(i+30),r=Ue(oe(i)*720-n*27*(s+.4),720)-125,a=Ue(oe(57+i)*410+n*32*(.5+s),410)-60,o=8+48*s*s;Jt(i%2?"black":"quill",r,a,o,o*.19*(.35+at(.62*F(n*2.1+i))),ie(e*(.42+.5*s)),1.2*F(n+i)+i,!1,t?.4:.91,130*s)}}function Gt(n,e,t,i,s=0,r=0,a=1,o=0,c=1){let l=Yn[n],h=je(480,270*l.width/l.height)*i,f=h*l.height/l.width,u=(.5-e)*h,d=(.5-t)*f;Jt(n,240+u*Te(o)-d*F(o)+s,135+u*F(o)+d*Te(o)+r,h,f,a,o,!1,c,-51)}function Ds(n=19){Ge(0,0,480,n,"#020409"),Ge(0,270-n,480,n,"#020409")}function yi(n,e,t=1,i="left",s=223){let r=i==="left"?24:456,a=M.createLinearGradient(0,s-54,0,260);a.addColorStop(0,"#02081300"),a.addColorStop(1,"#040715ed"),Ge(0,s-54,480,314-s,a,t),yt(e,r,s-14,5.5,"#ffd59b",i,t,600),yt(n,r,s+1,8.5,"#fff6e4",i,t,600)}function q2(n,e){if(qe||e<.03)return;let t=Ct(n*24);for(let i=0;i<17;i++){let s=oe(t+i)*260;Ge(oe(t*7+i)*442,s,96,oe(i)*3,i%3?we:ln,e*.2*oe(t+i))}}function K0(n,e=!1){if(n<0||n>=1)return;let t=790*n-152,i=e?ln:we;M.save(),M.transform(1,0,-.32,1,t,0);for(let s=0;s<12;s++)Ge(-110+s*16,0,5+5*oe(s),270,s%3?Sn:i,.32);Ge(-47,0,110,270,"#040a12",.98),Ge(52,0,2,270,i),M.restore()}function Y2(n,e){let t=e-32;if(t<1.86){let i=se(t/1.86);Gt("m1",.5,.51,1.22-.12*i,38-54*i,0,1,.019*(1-i),.91),Hn(n,.9),$e(422-181*i,130,59,"#ffbc61",.84);for(let s=0;s<3;s++){let r=Ue(n*263+s*193,592)-60;Ge(r-4,0,4,270,Sn,.65),Ge(r+4,0,1,270,Sn,.8)}yi("\u672B\u73ED\u8F66\u4ECE\u4ED6\u4EEC\u9762\u524D\u5F00\u4E86\u8FC7\u53BB\u3002","\u6863\u6848 07    /    \u5F85\u64A4\u79BB\u4EBA\u6570   0",se(t*3))}else if(t<3.32){let i=se((t-1.86)/1.46);Gt("m2",.47,.441,1.06+.47*i,-17*i,4,1,.025*i),Hn(n,.31),yi("\u7535\u8BDD\u63A5\u901A\u4E86\u3002\u53EF\u5730\u56FE\u4E0A\uFF0C\u5DF2\u7ECF\u6CA1\u6709\u8FD9\u6761\u8857\u3002","\u65E7\u57CE\u533A    /    \u6700\u540E\u4E00\u6B21\u547C\u53EB",1,"right")}else if(t<4)Gt("d0",.515,.434,1.19+(t-3.32)*.53,0,0),Hn(n,.33);else{let i=se((t-4)*1.2);Gt("d1",.517,.414,1.57-.52*i,-10,0,1,.032*(1-i)),$e(219,144,65+80*i,ln,.79),Hn(n,.44),nr(n,1-i,220,144,ln)}q2(n,1-t%1),Ds(21),K0((t-1.78)/.17),K0((t-3.25)/.15,!0),Ge(0,0,480,270,Sn,ie((t-4.83)*6))}function Z2(n,e){let t=e/3;if(e<1.54){let i=se(e/1.6);Gt("down",.5,.5,1.15+i*.86,0,-8,1,.074-.39*i,.76),As(n,240,119,.9,3.5);for(let s=0;s<4;s++)$e(70+111*s,106+36*F(n+s),26,we,.43);yt("\u6D04  \u6C5F  \u5E02",240,125,14,Ee,"center",se(e*4)*se((1.48-e)*3)),yt("07     /     \u66B4 \u96E8 \u7B2C  107  \u5929",240,146,5.3,Ee,"center",se(e*4)*se((1.48-e)*3)),Ds(21),Ge(0,0,480,270,Sn,1-se(n/.85))}else{let i=se((e-1.54)/1.46);Gt("cover",.64,.425,1.34-.33*i,25-13*i,0,1,-.032*(1-i),.83),Hn(n,1.25),$e(127,173,49,we,.83),yi("\u300C\u4F60\u4EEC\u7EC8\u4E8E\u80AF\u505C\u8FD9\u4E00\u7AD9\u4E86\u3002\u300D","\u6797 \u9701     /     \u96E8\u52A1\u5458",dt(se((e-1.54)*4),se((3-e)*4))),Ds(21)}K0((e-1.47)/.15)}function J2(n,e){let t=e-90;if(t<1.19)Gt("m3",.51,.468,1.08+.29*se(t),-11,6,1,.043*se(t),.9),Hn(n,.88),yi(t<.64?"\u300C\u522B\u8DD1\u4E86\u3002\u300D":"\u300C\u55EF\u3002\u300D",t<.64?"\u6797 \u9701":"\u8BB8 \u91CE",1,"right");else{let i=(t-1.19)/.81;Gt("up",.5,.5,1.13+.85*i,0,10*i,1,.19*i,.63),$0(n,240,134,.85,i),nd(n,240,135,235*(1-i)+42,n,1,2.5);let s=113-87*i;Vn(8,240,131,s,1-se(i*1.38),.12*i),As(n,240,135,1,3.6),$e(240,135,260*i,"#68eaff",i*.91),nr(n,i,240,135,Ee),Ge(0,0,480,270,Ee,se((i-.82)*6))}Ds(18)}var $2=[["#","\u5236 \u4F5C \u4EBA \u5458","BEFORE THE RAIN ENDS"],["\u5236\u4F5C","\u8FDF\u663C\u5DE5\u4F5C\u5BA4"],["\u76D1\u5236","\u7EAA\u5357\u4E54"],["\u5BFC\u6F14","\u5C91\u590F"],["\u8054\u5408\u5BFC\u6F14","\u4FDE\u5C71\u9E23"],["#","\u6545\u4E8B\u4E0E\u89D2\u8272","STORY & CAST"],["\u7F16\u5267","\u5468\u8FDF\u3000\u6C88\u8605"],["\u53D9\u4E8B\u8BBE\u8BA1","\u82CF\u8FDC\u97F3"],["\u5206\u955C","\u4F59\u6865\u3000\u963F\u91CE"],["\u5BF9\u767D\u6F14\u51FA","\u6C5F\u5FF5"],["\u6797\u9701","\u6E29\u77E5\u96E8"],["\u8BB8\u91CE","\u8DEF\u9E23\u5DDD"],["\u9001\u7EBF\u5458","\u767D\u5C7F"],["\u63A5\u7EBF\u5458","\u6C60\u6F84"],["#","\u7F8E\u672F\u4E0E\u6444\u5F71","ART & CAMERA"],["\u7F8E\u672F\u76D1\u7763","\u949F\u6D77\u5C9A"],["\u4EBA\u7269\u539F\u6848","\u84DD\u9CB8\u5C3E"],["\u5F52\u9E20\u8BBE\u8BA1","\u67CF\u4ECA\u3000\u79BE\u6728"],["\u573A\u666F\u539F\u753B","\u7A0B\u4EE5\u5317\u3000\u9752\u82D4"],["\u50CF\u7D20\u7ED8\u5236","\u5F90\u793C\u3000\u96E8\u5B50"],["\u8272\u5F69\u8BBE\u8BA1","\u5510\u672A\u592E"],["\u6444\u5F71\u76D1\u7763","\u5BAB\u5343\u6811"],["\u955C\u5934\u8BBE\u8BA1","\u8FDE\u5DDD\u3000\u767D\u6768"],["\u526A\u8F91","\u5343\u53F6\u821F"],["#","\u6218\u6597\u4E0E\u7279\u6548","COMBAT & VFX"],["\u6218\u6597\u8BBE\u8BA1","\u9648\u6CCA\u821F"],["\u5F39\u5E55\u7F16\u6392","\u4E09\u5341\u4E03\u53F7"],["\u5173\u5361\u8BBE\u8BA1","\u4E54\u5CA9\u3000\u66F2\u98CE"],["\u7279\u6548\u76D1\u7763","\u7F57\u7130"],["\u6253\u51FB\u6F14\u51FA","\u7C73\u5CB8\u3000\u5C0F\u51DB"],["\u5149\u5F71\u5408\u6210","\u4E00\u5DDD\u661F"],["#","\u7A0B\u5E8F\u4E0E\u6280\u672F","ENGINEERING"],["\u4E3B\u7A0B\u5E8F","\u9646\u821F"],["\u6E32\u67D3\u5F00\u53D1","\u6714\u98CE\u3000\u90C1\u884C"],["\u73A9\u6CD5\u7A0B\u5E8F","\u96E8\u5DF7\u732B"],["\u97F3\u4E50\u540C\u6B65","\u675C\u6E05\u548C"],["\u754C\u9762\u8BBE\u8BA1","\u9E7F\u9752\u3000\u6797\u6D0B"],["\u6D4B\u8BD5","\u6816\u8FDF\u3000\u963F\u542F\u3000\u5317\u6E2F"],["#","\u58F0\u97F3\u4E0E\u97F3\u4E50","SOUND & MUSIC"],["\u58F0\u97F3\u8BBE\u8BA1","\u6C88\u6CFD\u6DF1"],["\u73AF\u5883\u5F55\u97F3","\u5357\u6C9A"],["\u6DF7\u97F3","\u65BD\u8A00"],["\u97F3\u4E50","\u300A\u5C0F\u9E20\u300B"],["","\u6D45\u6C34 ShallowEnd"],["","After Life After Death"],["#","\u7279\u522B\u9E23\u8C22","SPECIAL THANKS"],["","\u7B2C\u4E03\u7AD9\u7684\u591C\u73ED\u63A5\u7EBF\u5458"],["","\u6700\u540E\u4E00\u73ED\u8F66\u7684\u4E58\u5BA2"],["","\u4EE5\u53CA\u5C4F\u5E55\u524D\u7684\u4F60"],["#","\u8C22 \u8C22 \u6E38 \u73A9","END OF THE LINE"]];function K2(n){if(n<553||n>=Ve(184))return;let e=(n-553)/(Ve(184)-553),t=dt(.22+.78*se((n-553)/.48),se((1-e)*21)),i=401,s=M.createLinearGradient(283,0,480,0);s.addColorStop(0,"#04081900"),s.addColorStop(.34,"#060c20be"),s.addColorStop(1,"#03091cf1"),Ge(283,0,197,270,s,t),M.save(),M.beginPath(),M.rect(306,20,174,230),M.clip();let r=225-e*1460;for(let[a,o,c]of $2){a==="#"&&c!=="BEFORE THE RAIN ENDS"&&(r+=17);let l=dt(se((r-20)/22),se((248-r)/21))*t;l>0&&(a==="#"?(Re(i-45,r-17,i-6,r-17,"#ffc67c",.46,l*.74),ci(i,r-17,3,3,rt,l,he/4),Re(i+6,r-17,i+45,r-17,"#ffc67c",.46,l*.74),yt(o,i,r-3,9.3,"#fff1d5","center",l),yt(c,i,r+8,4.35,"#ffc88c","center",l,600)):a?(yt(a,389,r,5.65,"#ffcea6","right",l,500),yt(o,398,r,6.85,"#f6fbff","left",l,600)):yt(o,i,r,6.6,Ee,"center",l)),r+=a==="#"?38:20}M.restore()}function id(n,e,t,i,s=1){if(t<.001)return;let r=t*(qe?.36:1),a=240-n,o=135-e;as(()=>{M.save(),M.translate(n,e),M.scale(1,.08),Xt(0,0,153*s,"#ffb656",.65*r),M.scale(1,.22),Xt(0,0,187*s,"#fff5c8",.78*r),M.restore()}),as(()=>{Xt(n,e,111*s,"#ff9245",.32*r),M.save(),M.translate(n,e),M.rotate(-.014),M.scale(1,.009),Xt(0,0,320*s,"#ffcd8d",.53*r),M.restore();for(let[c,l,h,f]of[[.49,9,"#ffc075",.13],[.72,4,"#ffc55b",.25],[1.27,3,"#ffb160",.2],[1.58,15,"#eb672d",.18],[1.96,8,"#66e5fa",.17],[2.22,3,"#92d4ee",.23],[2.66,34,"#f66138",.13],[3.37,53,"#7d9cce",.095]]){let u=n+c*a,d=e+c*o;if(u<-l||u>480+l||d<-l||d>270+l)continue;M.save(),M.translate(u,d),M.rotate(.23+.07*i),M.scale(.92,1);let p=M.createRadialGradient(0,0,0,0,0,l);p.addColorStop(0,h+"28"),p.addColorStop(.74,h+"6f"),p.addColorStop(.89,h+"db"),p.addColorStop(1,h+"00"),M.beginPath();for(let _=0;_<8;_++)M.lineTo(l*Te(_*he/4),l*F(_*he/4));M.closePath(),M.globalAlpha=ie(r*f*1.72),M.fillStyle=p,M.fill(),M.restore()}})}function sd(n,e,t,i){i<=0||as(()=>{M.save(),M.translate(n,e);for(let s=0;s<17;s++){let r=(oe(s+80)-.5)*2.58+.036*F(t*.22+s*2),a=.016+.084*oe(s+174);M.save(),M.rotate(r);let o=M.createLinearGradient(0,1,0,330);o.addColorStop(0,"#fff1bf00"),o.addColorStop(.24,"#ffdfa1"),o.addColorStop(1,"#ffaf5200"),M.fillStyle=o,M.globalAlpha=ie(i*(qe?.24:1)*(.012+.035*oe(s+119)));for(let c=1;c<=5;c++){let l=a*330*c/5;M.beginPath(),M.moveTo(0,0),M.lineTo(-l,330),M.lineTo(l,330),M.closePath(),M.fill()}M.restore()}M.restore()})}function Q2(n,e){let t=e-144,i=t/8,s=se(i),r=.67*s+.33*i,a=2.03-1.01*r,o=-39+55*r+6*F(he*2*i),c=107*(1-r),l=240+o,h=135+(.264-.5)*270*a+c,f=se((t-.64)/2.5),u=se((t-2.52)/.75),d=se((t-.75)/2.65);Gt("sun",.5,.5,a,o,c,1,0,.26+.74*d);let p=.75*se(t/6.7)+.25*i,_=.72*se(t/5.2)+.28*i,m=.77*se(t/4.28)+.23*i;for(let S of[-1,1]){let C=S<0;Jt("bank2",l+S*(152+340*p)+26,h+4-62*p,570,133,1-se((t-3.5)/3.8),S*.063,C,.49+.63*f),Jt("bank1",l+S*(137+446*_)-15,h-91-86*_+12*S,686,270,1-se((t-4)/3.5),he-S*.13,C,.66+.56*f),Jt("bank1",l+S*(128+418*_)+36,h+122+140*_-21*S,618,243,1-se((t-3.1)/2.7),S*.1,!C,.72+.48*f)}Jt("bank0",l-85-410*m,h-128-158*m,830,346,1-se((t-2.6)/2.2),he-.078,!0,.73+.46*f),Jt("bank0",l+213+435*m,h+89+149*m,965,372,1-se((t-2.6)/2.4),.17,!0,.82+.39*f),Jt("bank0",l-160-467*m,h+169+117*m,896,344,1-se((t-2.6)/2.5),-.17,!1,.88+.41*f),Ge(0,0,480,270,"#091943",.3*(1-d));let g=Math.exp(-((t-3.12)**2)/.19);sd(l,h,n,u*(.75+.34*F(i*he))),id(l,h,u*(.49+.84*g+.16*F(he*i)),n,1.06),as(()=>{for(let S=0;S<62;S++){let C=oe(S+182),T=(.5+.5*F(n*(2+3*oe(S+92))+S*7))**5,w=l+(oe(S+6)-.5)*(26+45*C)*a,A=h+(91+C*84)*a;A<255&&Re(w,A,w+a*(2+7*T),A,"#ffe2a4",.44,T*u*.72)}}),ah(n,tn(16+45*f)),As(n,l,h,.28,.18,!0),Ge(0,0,480,270,"#fff4d8",1-se(t/.73)),e>=148&&yi("\u96E8 \u505C \u4E86\u3002","\u6D04 \u6C5F \u5E02    /    \u7B2C \u4E03 \u7AD9",dt(se(e-148),se(151.7-e)),"right")}var j2=[[[0,.493,.36,1.045,1.32,12,0],[1.12,.421,.223,1.045,1.19,5,10],[2.18,.49,.286,1.23,1.09,-12,9],[2.6,.46,.274,1.055,1.23,-5,10]],[[0,.531,.425,1.04,1.31,-8,0,.506,.482],[1,.537,.39,1.1,1.255,-11,8,.513,.505],[2.02,.606,.203,1.065,1.53,-58,26,.316,.361]]];function e_(n,e,t,i){as(()=>{Xt(n,e,2.4*i,"#ff6528",.52+.19*F(t*2)),it(n,e,.53*i,"#ffc172",0,.91);for(let s=0;s<4;s++){let r=n,a=e;for(let o=1;o<=46;o++){let c=o/46,l=n+i*c*(12+7*F(11*c-t*1.6)+2.7*F(22*c-t*.93+s*.75)),h=e-c*i*54;Re(r,a,l,h,"#e0eaff",(.33+c*(1.35+s*.27))*i,.082*(1-c)),r=l,a=h}}})}function t_(n,e){let t=e<156?0:1,[i,,s,r]=Da[t],a=e-i,o=a/4,c=j2[t],l=c.findLastIndex(Fe=>a>=Fe[0]),[h,f,u,d,p,_,m,g,S]=c[l],C=(a-h)/((c[l+1]?.[0]??4)-h),T=C*.67+.33*se(C),w=(t?"balcony":"parcel")+l,A=Xe(d,p,T),x=Yn[w],b=je(480,270*x.width/x.height)*A,U=b*x.height/x.width,P=240+_*T+(t?-1:1)*3*F(C*he),D=135+m*T,G=(t?1:-1)*(.018-.034*T);l>=1&&(D+=dt((U-270)*.41,t&&l===2?52:25));let J=(Fe,Mt)=>[P+(Fe-.5)*b*Te(G)-(Mt-.5)*U*F(G),D+(Fe-.5)*b*F(G)+(Mt-.5)*U*Te(G)],[I,q]=J(f,u),Q=t?2.35:1.82,H=a-Q,ae=se((H+.27)/.52);Jt(w,P,D,b,U,1,G,!1,.87+.15*se((a-.26)/2.42),-51);let Y=t?.71:.56,ne=ie(H,-1.4,1.4),re=I-q*Y+ne*164,Ce=M.createLinearGradient(re-79,0,re+79/(1+Y*Y),-(158*Y)/(1+Y*Y));Ce.addColorStop(0,"#ef9a2c00"),Ce.addColorStop(.34,"#ffbc5918"),Ce.addColorStop(.43,"#ffdb8154"),Ce.addColorStop(.54,"#452d452a"),Ce.addColorStop(.69,"#0e173b69"),Ce.addColorStop(1,"#09163475"),Ge(0,0,480,270,Ce);let Ye=Math.exp(-((H-.07)**2)/.07),$=se((a-.39)/1.42),ye=t?0:se((a-2.14)/.26),Ie=36+88*$+19*F(a*1.78),ze=9+24*F(a*.82);if(sd(Ie,ze-46,n,.58*$),as(()=>{Xt(I-11,q+7,31+11*l,"#ffae54",.29*Ye+ae*(.095-.048*ye)),Xt(Ie,ze,210,"#ff983e",.25*$)}),id(Ie,ze,(.24*$+.74*Ye+.13*ae)*(1-.4*ye),n,.88),t){e_(...J(g,S),n,[.39,.67,1][l]*A);{let[Fe,Mt]=J(...[[.389,.359],[.125,.528],[.109,.572]][l]);M.save(),M.translate(Fe,Mt),M.scale(1,.58);for(let Be=0;Be<3;Be++){let gt=Ue(.58*n+Be/3,1);it(0,0,gt*[11,20,22][l]*A,"#fff1cb",.45,(1-gt)*.46)}M.restore()}}for(let Fe=0;Fe<34;Fe++){let Mt=Ue(oe(Fe+781)*540+9*n+4*F(Fe+n*1.2),510)-15,Be=Ue(oe(Fe+812)*290-n*5,290)-10,gt=se((re-Mt+Y*Be)/85)*(.45+.4*F(Fe+n*2));it(Mt,Be,.22+oe(Fe+346)**4*.75,"#ffeda9",0,gt)}let Se=M.createRadialGradient(I,q,55,I,q,333);Se.addColorStop(0,"#04081700"),Se.addColorStop(1,"#05081f72"),Ge(0,0,480,270,Se),yi(r,s,dt(se((o-.56)*9),se((1-o)*7)),t?"right":"left",229)}function n_(n,e){let t=Ue(e,1);if(e<125){let i=se(t*1.6),s=Math.exp(-t*10);Gt("stage",.5,.5,1.08+.42*i,-32*i,24*i,1,.05*F(i*he),.74),Hn(n,.72),Jt("dove",300-28*i,113+121*i,386+148*i,0,1,.08-.39*i),Vn(6,116-i*39,137+65*i,29+i*8),Ua(n,1-t);for(let r=0;r<560;r++){let a=oe(r+51),o=oe(r+11)*qn,c=t*(68+a*300),l=268+Te(o)*c,h=142+F(o)*c*.56+125*t*t;ai(l,h,2+5*a,1,r%2?we:"#ff7979",1-t,o)}Un(300,145,290,267,rt,23*(1-t),1-t),$e(292,155,160,s>.5?Ee:we,s),nr(n,s,297,139,we),Ds(19*i),Ge(0,0,480,270,Ee,s*(qe?.18:.62)),Ge(0,0,480,270,"#000000",se((t-.38)*1.6));return}if(e<128){let i=(e-125)/3;Gt("d2",.53,.53,1.49-.38*i,18*i,4,1,-.07+.075*i,.96),Hn(n,.33),Ge(0,0,480,270,"#000000",1-se((e-125.52)*1.22)),yi("\u300C\u6362\u6211\u80CC\u4F60\u3002\u300D","\u8BB8 \u91CE",dt(se(e-126),se((128-e)*1.9)),"right")}else if(e<132){let i=(e-128)/4,s=se((i-.26)*1.37),r=257-27*i,a=169-86*s+5*Te(n*2.7)+10*F(i*he*4)*F(he*i),o=1.14+.21*(1-s);Gt("stage",.5,.567,o,0,-8+32*s,1,.024*(1-s),.74);let c=se((i-.52)*2.15);c>0&&Gt("up",.5,.5,1.23,0,27*c,c,.8*c*.08,.81),Hn(n,.62),As(n,r,a,.41,-1.1);let l=90+47*i;for(let h of[-1,1])gf(r+6,a-13,33+83*se(i*2.2),n*2.65,-1,h);if(Vn(8,r,a,l,1,.04*F(n*2.65)),i<.45){M.save(),M.translate(r,447-a),M.scale(1,-.55),Va(8,0,0,l,.34),M.restore();for(let h=0;h<4;h++){let f=Ue(h*.25+n*.58,1);M.save(),M.translate(r,221),M.scale(1,.09),it(0,0,167*f,we,2,(1-f)*(1-i*2.2)),M.restore()}}$e(r-8,a-12,46,we,.4),Ua(n,.6*s)}else if(e<136){let i=B-132,s=["m0","m1","m2","d3"],r=se(t),a=s[i],o=i%2?1:-1;Gt(a,.5,.5,1.12+.14*r,o*(24-51*r),5*Te(r*he),1,.027*o*(1-r));let c=Ue(t+.12,1);i<3&&Hn(n,.33);let l=570-730*se(c);for(let h=0;h<3;h++){let f=l+h*17;Ge(f,-4,6,280,Sn,.77),Ge(f+5,-4,1,280,"#7093ab",.88)}Re(0,200,480,200,Sn,3,.62),$e(53+311*t,197,33,"#ffa53a",.45),yi(["\u4ED6\u4EEC\u66FE\u7ECF\u5206\u4E00\u526F\u8033\u673A\u3002","\u7B49\u540C\u4E00\u73ED\u8F66\u3002","\u62E8\u8FC7\u540C\u4E00\u4E2A\u53F7\u7801\u3002","\u540E\u6765\uFF0C\u5171\u7528\u4E00\u9897\u5FC3\u3002"][i],"07   /   0"+(i+1),dt(se(t*6),se((1-t)*7)),"left",231),K0(Ue(t+.081,1)/.16)}else if(e<140){let i=(e-136)/4,s=se(i),r=F(he*i),a=240+48*F(i*he*1.8),o=160-48*s+6*F(n*2.2),c=1.32+.42*s;Gt("down",.5,.5,c,13*Te(n*.81),12*F(n*.58),1,-.24+.47*s,.68);let l=se((i-.25)*2);l>0&&Gt("cloud",.5,.5,1.31-.14*l,0,0,l,.16*(1-l),.75),$0(n,240,96,.43*l,.45),As(n,a,o,.81,1.64);let h=113+41*r,f=n*2.63;for(let u of[-1,1])gf(a+4,o-16,h,f,i*.65-.2,u);Vn(8,a,o,130-42*s,1,.1*F(n*.72)),Ua(n,.9),Hn(n,.29,!0),i_(a,o,n,i)}else if(e<141.63){let i=(e-140)/1.63;Gt("d3",.5,.5,1.12+i*.39,19-21*i,-13*i,1,.05*F(he*i)),As(n,268,166,1,1,!0),$e(255,172,112,rt,se(i)),Ge(0,0,480,270,"#ffeabd",se((i-.91)*11))}else if(e<144){let i=(e-141.63)/2.37,s=se(i),r=240,a=156-65*s;Gt("cloud",.5,.5,1.36+.32*s,0,20*s,1,.04+.22*s,.65),$0(n,240,101,.9,i),nd(n,240,108,214-166*s,n*.87,.99,2),As(n,r,a,.9,-2.8);let o=104-74*i,c=se(i*1.8);M.save(),M.beginPath(),M.rect(0,0,480,a+o*(.55-1.18*c)),M.clip(),Va(8,r,a,o,1-.3*c,F(n)*.038),M.restore();for(let h=0;h<900;h++){let f=oe(h+6),u=ie((c-f)*1.5),d=h%2?1:-1;if(f>c)continue;let p=u*10+n,_=(11+63*oe(h+39))*F(he*u),m=Xe(r+o*(oe(h)-.5)*.58,240,u)+d*_*Te(p+f),g=Xe(a+o*(.5-f),100,u)+_*F(p)*.41;ai(m,g,u*2+.78,.9,d>0?"#ff785c":we,1,n+h)}let l=se((i-.35)*1.7);$e(240,100,174*l,Ee,.99),nr(n,.6*se(i),240,100,we),l>.04&&Un(240,110,240,110-l*236,we,3+32*l*l,.91),Ge(0,0,480,270,"#fff4cf",je(1-se(i*10),se((i-.83)*6)))}else if(e<152)Q2(n,e);else if(e<160)t_(n,e);else if(e<184){let i=Da.findLastIndex(u=>e>=u[0]),[s,r,a,o]=Da[i],c=Da[i+1]?.[0]||184,l=(e-s)/(c-s),h=se(l),f=(u,d,p)=>{let _=Da[u][1],m=u%2===0?1:-1;_===2?Gt("p2",.5,.5,1.048,0,0,p):_===8?Gt("p8",.5,.5,1.16+d*.67,0,18*d,p):Gt("p"+_,.5,.5,1.12+(m>0?d:1-d)*.17,m*(19-46*d),-11+17*d,p,.016*(1-d)*m,1.02)};if(i>0&&l<.12&&i!==2&&i!==3?(f(i-1,1,1),f(i,h,se(l/.12))):f(i,h,1),r!==2){As(n,230,100,.48,.19,!0),ah(n,23);let u=[324,81,0,376,332,360,68,406,261][r];$e(u+17*h,116+14*Te(n*.32),48+31*F(h*he),"#ffb457",.44)}if(r===3)for(let u=0;u<6;u++)Xt(47+76*u,110,53,"#ffcf79",.35*se((l-u*.13)*6));r===5&&l>.48&&yt("\u300C\u7ED9\u5148\u5230\u5BB6\u7684\u90A3\u4E00\u4E2A\u300D",29,186,7,Ee,"left",se((l-.48)*5)),r!==8?yi(o,a,dt(se(l*6),se((1-l)*6)),r===2||r>=3?"left":i%2?"right":"left",229):yi("\u6797\u9701\u3000\xB7\u3000\u8BB8\u91CE","\u540E\u8857\u5341\u4E03\u53F7",F(l*he),"left")}else if(e<185){Gt("sun",.5,.5,1.15,0,0,1,0,.55);let i=se(t*1.38),s=55+147*i;Re(0,34,480,50,Sn,3);for(let r of[-1,1]){let a=240+r*34*(1-se(t*5));it(a,s,5,"#ffb65c"),it(a,s,5.3,Ee,.6),$e(a-1.8,s-2,13,rt,.88)}i>.97&&(M.save(),M.translate(240,206),M.scale(1,.22),it(0,0,je(1,(t-.67)*460),Ee,1),M.restore()),Ge(0,0,480,270,"#000000",se((t-.77)/.23))}else Ge(0,0,480,270,"#000000"),it(190,135,2,ln,0,1-se(t*5)),yt("\u7B2C \u4E03 \u7AD9\u3000 \u5DF2 \u9001 \u8FBE",240,135,8,Ee,"center",se(t*6));Ds(18),K2(n)}function i_(n,e,t,i){for(let s=0;s<420;s++){let r=s%2?1:-1,a=Ue(t*.57+oe(s),1),o=n+r*(12+a*172+F(8*a+t)*11)*oe(s+21),c=e+a*(90+oe(s+12)*87)-22*at(F(s));ai(o,c,.6+a*1.4,.72,s%3?we:rt,(1-a)*.92,t*2+s)}}var rd=0,ad=0,Na=0,X0=0,_f=0;Ui.addEventListener("pointermove",n=>{let e=Ui.getBoundingClientRect();rd=(n.clientX-e.left)/e.width-.5,ad=(n.clientY-e.top)/e.height-.5});function s_(n){let e=1-Math.exp(-4*ie(n-_f,0,.1));if(_f=n,Na+=((qe?0:rd)-Na)*e,X0+=((qe?0:ad)-X0)*e,pt!=="home")return;let t=.5+.5*F(n*1.82),i=Ue(n*.18,1),s=149+7*F(n*.19)+Na*12,r=174+3*Te(n*.27)+X0*8;$e(s,r,26+t*18,we,.82);let a=ie(1-Ue(n+1.4,7.64)*2);if(!qe){as(()=>{Yr(180,0,240,110,Ct(n*11),we,.48,.5*a),Xt(191,55,155,we,.41*a)});for(let o=0;o<265;o++){let c=Ue(n*.22+o*.6131,1),l=c*10.3-oe(o+22)*.8+n*1.14,h=10+138*c*c,f=s+h*Te(l)*1.42,u=r-c*164+F(l)*h*.29,d=.44+.85*oe(o+702);ai(f,u,d,d*.77,o%7?we:Ee,F(c*he)*.9,l)}}for(let o=0;o<18;o++){let c=oe(o*11),l=Ue(n*(.068+c*.12)+oe(o+13),1),h=oe(o+7)*565-84*l+Na*24,f=l*365-48;h<211||Xt(h,f,2+c*9,we,(.07+.13*c)*F(l*he))}M.save(),M.translate(s,r),M.scale(1,.27),it(0,0,2+26*Ue(n*.6,1),we,.87,1-Ue(n*.6,1)),M.restore()}function od(n){M.setTransform(3,0,0,3,0,0),M.clearRect(0,0,480,270);let e=je(0,Fa(n)),t=Ue(e,1)*8;if(Wn&&(Wn.visible=!1),ol=sh=n,ll=0,pt==="play"){let i=!bt&&(B>=32&&B<40||B===115||B>=90&&B<=92||B>=124);st("tools").classList.toggle("cinema",B<4||i),st("touch").hidden=!Qc||B<3||i}B>=124?n_(n,e):W2(n,e,t),as(()=>{for(let i of Or)Re(i.x,i.y,i.x-i.vx*.034,i.y-i.vy*.034,i.color,.88,i.life*4)}),Tf()}function Q0(n){if(Xn){Wt||requestAnimationFrame(Q0);return}if(j3(),pt==="play"){let e=wt.currentTime;if(j0(e),wt.seeking)return;for((e+.05<Nt||e-Nt>2)&&(Nt=je(0,e-.05),Ht=[],O.inv=.95);Nt+1e-5<e&&pt==="play";){let t=dt(.01,e-Nt);Nt+=t,Qf(Nt,t)}od(Nt),Us(Nt)}else if(["home","guide","chapters","finish"].includes(pt)){Wn&&(Wn.visible=!1);let e=ol=n*.001;if(At=0,ll=0,M.setTransform(3,0,0,3,0,0),M.clearRect(0,0,480,270),pt==="finish")Nc("sun",1.03),ah(e);else{Nc("cover",1.05+.015*Te(e*.33),-16+8*F(e*.19)+6*Na,3*Te(e*.27)+X0*5),Hn(e,qe?.13:.56),s_(e);for(let t=0;t<42;t++){let i=Ue(e*.18+oe(t),1);ai(96+176*oe(t*3+7),208-i*124,.7,.8,we,F(he*i))}}Tf()}Wt||requestAnimationFrame(Q0)}async function r_(){wt.volume=.7,Z3(),Bf(wt.volume),await W3(),[[.01,.001,.305,.333],[.335,.001,.304,.333],[.675,.001,.318,.34],[.01,.343,.29,.321],[.33,.37,.271,.267],[.61,.37,.38,.27],[.02,.67,.261,.316],[.306,.68,.34,.31],[.675,.666,.28,.329]].forEach((e,t)=>Nn("s"+t,"cast",...e,!0));for(let e=0;e<9;e++)Nn("p"+e,"people",e%3/3+.0015,Ct(e/3)/3+.002,.33,.328);for(let e=0;e<4;e++)Nn("m"+e,"memory",e%2/2+.002,Ct(e/2)/2+.003,.496,.494);Nn("cloud","sky",.01,.001,.98,.49),Nn("sun","sky",.01,.505,.98,.49),Y0=cf(800),Jc=cf(5200),L2(),J3(),st("load").hidden=!0,Ns(),Wt?Wt.setAnimationLoop(Q0):requestAnimationFrame(Q0)}r_().catch(n=>{V3(),console.error(n)});var xf;Ui.addEventListener("pointermove",n=>{kt.contains(n.target)||st("tools").classList.contains("cinema")&&pt==="play"&&(st("tools").classList.add("visible"),clearTimeout(xf),xf=setTimeout(()=>st("tools").classList.remove("visible"),1450))});Ui.addEventListener("pointerdown",()=>{st("tools").classList.contains("cinema")&&pt==="play"&&st("tools").classList.toggle("visible")});})();
