(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var er=1e3,xo=1001,Cc=1002,wc=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,te=33779,ne=35840,P=35841,F=35842,re=35843,I=36196,L=37492,R=37496,z=37488,ie=37489,ae=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,et=36286,tt=2300,nt=2301,rt=2302,it=2303,B=2400,at=2401,ot=2402,st=3200,ct=`srgb`,V=`srgb-linear`,lt=`linear`,ut=`srgb`,dt=7680,ft=35044,pt=35048,mt=2e3;function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gt={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function yt(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bt(...e){let t=e.join(` `);t in gt||(gt[t]=!0,H(...e))}var xt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},St=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+`-`+Ct[t&255]+Ct[t>>8&255]+`-`+Ct[t>>16&15|64]+Ct[t>>24&255]+`-`+Ct[n&63|128]+Ct[n>>8&255]+`-`+Ct[n>>16&255]+Ct[n>>24&255]+Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]).toLowerCase()}function en(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t,n){return(1-n)*e+n*t}function nn(e){return 2**Math.floor(Math.log2(e))}function rn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new W,sn=new an,cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new cn,un=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fn=function(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),e}();function pn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hn,gn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hn===void 0&&(hn=ht(`canvas`)),hn.width=e.width,hn.height=e.height;let t=hn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pn(t[e]/255)*255):t[e]=pn(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_n=0,vn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yn(r[t].image)):e.push(yn(r[t]))}else e=yn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var bn=0,xn=new W,Sn=class e extends St{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xo,i=xo,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=Et(),this.name=``,this.source=new vn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xn).x}get height(){return this.source.getSize(xn).y}get depth(){return this.source.getSize(xn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x-=Math.floor(e.x);break;case xo:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y-=Math.floor(e.y);break;case xo:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=300,Sn.DEFAULT_ANISOTROPY=1;var Cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=en(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wn=class extends St{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cn(0,0,e,t),this.scissorTest=!1,this.viewport=new Cn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Sn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tn=class extends wn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},En=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wc,this.minFilter=wc,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wc,this.minFilter=wc,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new W,rr=new tr,ir=new W(0,0,0),ar=new W(1,1,1),or=new W,sr=new W,cr=new W,lr=new tr,ur=new an,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(en(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new W,hr=new an,gr=new tr,_r=new W,vr=new W,yr=new W,br=new an,xr=new W(1,0,0),Sr=new W(0,1,0),Cr=new W(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},ei={type:`childremoved`,child:null},ti=!0,ni=!0,ri=class e extends St{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new dr,r=new an,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tr},normalMatrix:{value:new cn}}),this.matrix=new tr,this.matrixWorld=new tr,this.matrixAutoUpdate=ti,this.matrixWorldAutoUpdate=ni,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?yt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):yt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni=e}};ri.DEFAULT_UP=new W(0,1,0);var ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ai={type:`move`},oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ai)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ci={h:0,s:0,l:0},li={h:0,s:0,l:0};function ui(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,fn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ui(i,r,e+1/3),this.g=ui(i,r,e),this.b=ui(i,r,e-1/3)}return fn.colorSpaceToWorking(this,r),this}setStyle(e,t=ct){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=si[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return fn.workingToColorSpace(di.copy(this),e),Math.round(en(di.r*255,0,255))*65536+Math.round(en(di.g*255,0,255))*256+Math.round(en(di.b*255,0,255))}getHexString(e=ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fn.workingColorSpace){fn.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fn.workingColorSpace){return fn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=ct){fn.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(li),ci.s===0&&(ci.h=li.h),li.s===0&&(li.h=ci.h);let n=tn(ci.h,li.h,t),r=tn(ci.s,li.s,t),i=tn(ci.l,li.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new G;G.NAMES=si;var fi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},pi=class extends ri{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new W,hi=new W,gi=new W,_i=new W,vi=new W,yi=new W,bi=new W,xi=new W,Si=new W,Ci=new W,wi=new Cn,Ti=new Cn,Ei=new Cn,ea=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),!ga(ha,aa,oa,sa,fa)))return!1;ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return ga(t,aa,oa,sa,fa)?(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ga(t,aa,oa,sa,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new W,new W,new W,new W,new W,new W,new W,new W],ra=new W,ia=new ta,aa=new W,oa=new W,sa=new W,ca=new W,la=new W,ua=new W,da=new W,fa=new W,pa=new W,ma=new W,ha=[1,0,0,0,1,0,0,0,1];function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=new W,va=new U,ya=0,ba=class extends St{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ya++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},xa=class extends ba{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sa=class extends ba{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends ba{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ca=new ta,wa=new W,Ta=new W,Ea=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ta)),this.expandByPoint(wa.copy(e.center).sub(Ta)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eo=0,to=new tr,no=new ri,ro=new W,io=new ta,ao=new ta,oo=new W,so=new W,co=new W,lo=class e extends St{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sa:xa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return to.makeRotationFromQuaternion(e),this.applyMatrix4(to),this}rotateX(e){return to.makeRotationX(e),this.applyMatrix4(to),this}rotateY(e){return to.makeRotationY(e),this.applyMatrix4(to),this}rotateZ(e){return to.makeRotationZ(e),this.applyMatrix4(to),this}translate(e,t,n){return to.makeTranslation(e,t,n),this.applyMatrix4(to),this}scale(e,t,n){return to.makeScale(e,t,n),this.applyMatrix4(to),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)yt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,io.min),co.addVectors(this.boundingBox.max,io.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(io.min),this.boundingBox.expandByPoint(io.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)yt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(io.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(io.min,ao.min),co.addVectors(io.max,ao.max),io.expandByPoint(so),io.expandByPoint(co)):(io.expandByPoint(ao.min),io.expandByPoint(ao.max))}io.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)oo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(oo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)oo.fromBufferAttribute(a,t),o&&(ro.fromBufferAttribute(e,t),oo.add(ro)),r=Math.max(r,n.distanceToSquared(oo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ba(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ba(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oo.fromBufferAttribute(e,t),oo.normalize(),e.setXYZ(t,oo.x,oo.y,oo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ba(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=new W,fo=new W,po=new cn,mo=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uo.subVectors(n,t).cross(fo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(uo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||po.getNormalMatrix(e),r=this.coplanarPoint(uo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ho=0,go=class extends St{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dt,this.stencilZFail=dt,this.stencilZPass=dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_o=new W,vo=new W,yo=new W,bo=new W,t=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_o)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_o.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_o.copy(this.origin).addScaledVector(this.direction,t),_o.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vo.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(vo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=bo.dot(this.direction),s=-bo.dot(yo),c=bo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vo).addScaledVector(yo,d),f}intersectSphere(e,t){if(e.radius<0)return null;_o.subVectors(e.center,this.origin);let n=_o.dot(this.direction),r=_o.dot(_o)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_o)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,I=k-te*A,L=j-N*M,R=ee-te*M,z=L*I-R*re,ie=P*R-F*L,ae=re*F-I*P;if(r){if(z<0||ie<0||ae<0)return null}else if((z<0||ie<0||ae<0)&&(z>0||ie>0||ae>0))return null;let oe=z+ie+ae;if(oe===0)return null;let se=ne*(z*D+ie*A+ae*M);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},So=class extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Co=new tr,wo=new t,To=new Ea,Eo=new W,es=new W,ts=new W,ns=new W,rs=new W,is=new W,as=new W,os=new U,ss=new U,cs=new U,ls=new Cn,us=new Cn,ds=new W,fs=new W,q=class extends ri{constructor(e=new lo,t=new So){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){us.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ls.fromBufferAttribute(a[e],t),o?us.addScaledVector(ls,r):us.addScaledVector(ls.sub(n),r))}n.add(us)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),wo.copy(e.ray).recast(e.near),To.containsPoint(wo.origin)===!1&&(wo.intersectSphere(To,Eo)===null||wo.origin.distanceToSquared(Eo)>(e.far-e.near)**2)||(Co.copy(i).invert(),wo.copy(e.ray).applyMatrix4(Co),(n.boundingBox===null||wo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ps(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ps(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ps(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ps(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ps(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,es),e.getVertexAttribute(`position`,c,ts),e.getVertexAttribute(`position`,l,ns);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fs.copy(s),fs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fs);return c<n.near||c>n.far?null:{distance:c,point:fs.clone(),object:e}}(e,t,n,r,es,ts,ns,ds);if(u){let t=new W;ea.getBarycoord(ds,es,ts,ns,t),i&&(e.getVertexAttribute(`uv`,s,os),e.getVertexAttribute(`uv`,c,ss),e.getVertexAttribute(`uv`,l,cs),u.uv=new U().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,os),e.getVertexAttribute(`uv1`,c,ss),e.getVertexAttribute(`uv1`,l,cs),u.uv1=new U().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z)),o&&(e.getVertexAttribute(`normal`,s,rs),e.getVertexAttribute(`normal`,c,is),e.getVertexAttribute(`normal`,l,as),u.normal=new W().addScaledVector(rs,t.x).addScaledVector(is,t.y).addScaledVector(as,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ea.getNormal(es,ts,ns,n.normal),u.face=n,u.barycoord=t}return u}var ms=class extends Sn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=wc,l=wc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hs=class extends ba{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new tr,_s=new tr,vs=[],ys=new ta,bs=new tr,xs=new q,Ss=new Ea,Cs=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ys.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(ys)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ss.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gs),_s.multiplyMatrices(n,gs),xs.matrixWorld=_s,xs.raycast(e,vs);for(let e=0,n=vs.length;e<n;e++){let n=vs[e];n.instanceId=i,n.object=this,t.push(n)}vs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Ea,Ts=new U(.5,.5),Es=new W,ec=class{constructor(e=new mo,t=new mo,n=new mo,r=new mo,i=new mo,a=new mo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476+Ts.distanceTo(e.center),ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new tr,nc=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ec),n[e].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rc=class extends go{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic=new tr,ac=new t,oc=new Ea,sc=new W,cc=class extends ri{constructor(e=new lo,t=new rc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=i,e.ray.intersectsSphere(oc)===!1)return;ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sc.fromBufferAttribute(l,n),lc(sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sc.fromBufferAttribute(l,a),lc(sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lc(e,t,n,r,i,a,o){let s=ac.distanceSqToPoint(e);if(s<n){let n=new W;ac.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uc=class extends Sn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends Sn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class extends Sn{constructor(e,t,n=m,r,i,a,o=wc,s=wc,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=m,n=301,r,i,a=wc,o=wc,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends lo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_c=class e extends lo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vc=class e extends lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class e extends vc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bc=class e extends lo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(en(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(en(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sc=class extends xc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Sc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tc=new W,Ec=new W,el=new r,tl=new r,nl=new r,rl=class extends xc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Ec.subVectors(n[0],n[1]).add(n[0]),s=Ec);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Tc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Tc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),tl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),nl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),tl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),nl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(el.calc(o),tl.calc(o),nl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function il(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function al(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ol(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var sl=class extends xc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ol(e,n.x,r.x,i.x,a.x),ol(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends xc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ol(e,n.x,r.x,i.x,a.x),ol(e,n.y,r.y,i.y,a.y),ol(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends xc{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends xc{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends xc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(al(e,n.x,r.x,i.x),al(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends xc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(al(e,n.x,r.x,i.x),al(e,n.y,r.y,i.y),al(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends xc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(il(a,o.x,s.x,c.x,l.x),il(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:rl,CubicBezierCurve:sl,CubicBezierCurve3:cl,EllipseCurve:Sc,LineCurve:ll,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:fl,SplineCurve:pl}),hl=class extends xc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ml[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gl=class extends hl{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dl(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sl(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_l=class extends gl{constructor(e){super(e),this.uuid=Et(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gl().fromJSON(n))}return this}};function vl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ru(o))}i.sort(El);for(let e=0;e<i.length;e++)n=eu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xl(a,o,n,s,c,l,0),o}function yl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=mu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=mu(i/r|0,e[i],e[i+1],a);return a&&cu(a,a.next)&&(hu(a),a=a.next),a}function bl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cu(n,n.next)||su(n.prev,n,n.next)===0)){if(hu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=nu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cl(e,r,i,a):Sl(e))t.push(c.i,e.i,l.i),hu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wl(bl(e),t),xl(e,t,n,r,i,a,2)):o===2&&Tl(e,t,n,r,i,a):xl(bl(e),t,n,r,i,a,1);break}}}function Sl(e){let t=e.prev,n=e.next;if(su(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&au(r,o,i,s,a,c,p.x,p.y)&&su(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cl(e,t,n,r){let i=e.prev,a=e.next;if(su(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=nu(f,p,t,n,r),_=nu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&au(o,l,s,u,c,d,v.x,v.y)&&su(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&au(o,l,s,u,c,d,y.x,y.y)&&su(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&au(o,l,s,u,c,d,v.x,v.y)&&su(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&au(o,l,s,u,c,d,y.x,y.y)&&su(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cu(r,i)&&lu(r,n,n.next,i)&&fu(r,i)&&fu(i,r)&&(t.push(r.i,n.i,i.i),hu(n),hu(n.next),n=e=i),n=n.next}while(n!==e);return bl(n)}function Tl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ou(o,e)){let s=pu(o,e);o=bl(o,o.next),s=bl(s,s.next),xl(o,t,n,r,i,a,0),xl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function El(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function eu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cu(e,n))return n;do{if(cu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&iu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);fu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&tu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=pu(n,e);return bl(r,r.next),bl(n,n.next)}function tu(e,t){return su(e.prev,e,t.prev)<0&&su(t.next,e,e.next)<0}function nu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ru(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function iu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function au(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&iu(e,t,n,r,i,a,o,s)}function ou(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(fu(e,t)&&fu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(su(e.prev,e,t.prev)||su(e,t.prev,t))||cu(e,t)&&su(e.prev,e,e.next)>0&&su(t.prev,t,t.next)>0)}function su(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cu(e,t){return e.x===t.x&&e.y===t.y}function lu(e,t,n,r){let i=du(su(e,t,n)),a=du(su(e,t,r)),o=du(su(n,r,e)),s=du(su(n,r,t));return!!(i!==a&&o!==s||i===0&&uu(e,n,t)||a===0&&uu(e,r,t)||o===0&&uu(n,e,r)||s===0&&uu(n,t,r))}function uu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function du(e){return e>0?1:e<0?-1:0}function fu(e,t){return su(e.prev,e,e.next)<0?su(e,t,e.next)>=0&&su(e,e.prev,t)>=0:su(e,t,e.prev)<0||su(e,e.next,t)<0}function pu(e,t){let n=gu(e.i,e.x,e.y),r=gu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function mu(e,t,n,r){let i=gu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function hu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _u=class{static triangulate(e,t,n=2){return vl(e,t,n)}},vu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yu(e),bu(n,e);let a=e.length;t.forEach(yu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bu(n,t[e]);let o=_u.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xu=class e extends lo{constructor(e=new _l([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Su:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;vu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];vu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||yt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=vu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=vu.triangulateShape(e,t)}let ne=te.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];I(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);L(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function L(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ml[i.type]().fromJSON(i)),new e(r,t.options)}},Su={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}},Cu=class e extends bc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wu=class e extends lo{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=en(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Tu=class e extends lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=class e extends lo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ed=class e extends lo{constructor(e=new _l([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},td=class e extends lo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nd=class e extends lo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rd=class e extends lo{constructor(e=new fl(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function id(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(od(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(od(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ad(e){let t={};for(let n=0;n<e.length;n++){let r=id(e[n]);for(let e in r)t[e]=r[e]}return t}function od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fn.workingColorSpace}var cd={clone:id,merge:ad},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dd=class extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=id(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fd=class extends dd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pd=class extends J{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},md=class extends go{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=st,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _d(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bd=class extends yd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:B,endingEnd:B}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case at:i=e,o=2*t-n;break;case ot:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case at:a=e,s=2*n-t;break;case ot:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cd=class extends yd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ed(n,t,g,y,r);i[p]=wd(x,o,_,b,m)}return i}};function wd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ed(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_d(t,this.TimeBufferType),this.values=_d(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_d(e.times,Array),values:_d(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Array),outTangents:_d(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tt:t=this.InterpolantFactoryMethodDiscrete;break;case nt:t=this.InterpolantFactoryMethodLinear;break;case rt:t=this.InterpolantFactoryMethodSmooth;break;case it:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tt;case this.InterpolantFactoryMethodLinear:return nt;case this.InterpolantFactoryMethodSmooth:return rt;case this.InterpolantFactoryMethodBezier:return it}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vd(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(yt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){yt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){yt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){yt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ef.prototype.ValueTypeName=``,ef.prototype.TimeBufferType=Float32Array,ef.prototype.ValueBufferType=Float32Array,ef.prototype.DefaultInterpolation=nt;var rf=class extends ef{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`bool`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=tt,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`color`;var of=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`number`;var sf=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},cf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};cf.prototype.ValueTypeName=`quaternion`,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends ef{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`string`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=tt,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`vector`;var df=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ff=class extends df{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pf=new tr,mf=new W,hf=new W,gf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_f=new W,vf=new an,yf=new W,bf=class extends ri{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tr,this.projectionMatrix=new tr,this.projectionMatrixInverse=new tr,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xf=new W,Sf=new U,Cf=new U,wf=class extends bf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xf.x,xf.y).multiplyScalar(-e/xf.z),xf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xf.x,xf.y).multiplyScalar(-e/xf.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Cf),t.subVectors(Cf,Sf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tf=class extends gf{constructor(){super(new wf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ef=class extends df{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ep=class extends gf{constructor(){super(new wf(90,1,.5,500)),this.isPointLightShadow=!0}},tp=class extends df{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},np=class extends bf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rp=class extends gf{constructor(){super(new np(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ip=class extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ap=class extends df{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},op=class extends lo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sp=-90,cp=1,lp=class extends ri{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wf(sp,cp,e,t);r.layers=this.layers,this.add(r);let i=new wf(sp,cp,e,t);i.layers=this.layers,this.add(i);let a=new wf(sp,cp,e,t);a.layers=this.layers,this.add(a);let o=new wf(sp,cp,e,t);o.layers=this.layers,this.add(o);let s=new wf(sp,cp,e,t);s.layers=this.layers,this.add(s);let c=new wf(sp,cp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},up=class extends wf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dp=RegExp(`[\\[\\]\\.:\\/]`,`g`),fp=`[^\\[\\]\\.:\\/]`,pp=`((?:WC+[\\/:])*)`.replace(`WC`,fp),mp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fp),hp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fp),gp=RegExp(`^`+pp+`([^\\[\\]:\\/]+)?`+mp+hp+`$`),_p=[`material`,`materials`,`bones`,`map`],vp=[`__proto__`,`constructor`,`prototype`],yp=class{constructor(e,t,n){let r=n||bp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dp,``)}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_p.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vp.includes(r)||vp.includes(n.objectIndex)||vp.includes(i)||vp.includes(a)){yt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){yt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){yt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){yt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){yt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){yt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){yt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){yt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){yt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){yt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){yt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){yt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bp.Composite=yp,bp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bp.prototype.GetterByBindingType=[bp.prototype._getValue_direct,bp.prototype._getValue_array,bp.prototype._getValue_arrayElement,bp.prototype._getValue_toArray],bp.prototype.SetterByBindingTypeAndVersioning=[[bp.prototype._setValue_direct,bp.prototype._setValue_direct_setNeedsUpdate,bp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_array,bp.prototype._setValue_array_setNeedsUpdate,bp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_arrayElement,bp.prototype._setValue_arrayElement_setNeedsUpdate,bp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_fromArray,bp.prototype._setValue_fromArray_setNeedsUpdate,bp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var xp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),Sp=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=en(e,-65504,65504),xp.floatView[0]=e;let t=xp.uint32View[0],n=t>>23&511;return xp.baseTable[n]+((t&8388607)>>xp.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return xp.uint32View[0]=xp.mantissaTable[xp.offsetTable[t]+(e&1023)]+xp.exponentTable[t],xp.floatView[0]}(e)}};function Cp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case re:return Math.max(e,16)*Math.max(t,8)/4;case ne:case F:return Math.max(e,8)*Math.max(t,8)/2;case I:case L:case z:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case R:case ae:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Ep={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},em=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new dd({name:`CubemapFromEquirect`,uniforms:id(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new lp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lp(1,10,null),this._boxMesh=new q(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nm(e,t,n){return new em(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:V,depthBuffer:n})}function rm(e,t,n){return new dd({name:e,uniforms:t,vertexShader:Ep.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function im(e){return rm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function am(e){return rm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,sm=256,cm=512,lm=class{constructor(e){this._cubeMapGenerator=new tm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),om),s=Math.min(2*a,sm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),sm),cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},um={basic:{uniforms:ad([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Ep.meshbasic_vert,fragmentShader:Ep.meshbasic_frag},lambert:{uniforms:ad([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Ep.meshlambert_vert,fragmentShader:Ep.meshlambert_frag},phong:{uniforms:ad([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ep.meshphong_vert,fragmentShader:Ep.meshphong_frag},standard:{uniforms:ad([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ep.meshphysical_vert,fragmentShader:Ep.meshphysical_frag},toon:{uniforms:ad([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:Ep.meshtoon_vert,fragmentShader:Ep.meshtoon_frag},matcap:{uniforms:ad([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Ep.meshmatcap_vert,fragmentShader:Ep.meshmatcap_frag},points:{uniforms:ad([Y.points,Y.fog]),vertexShader:Ep.points_vert,fragmentShader:Ep.points_frag},dashed:{uniforms:ad([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ep.linedashed_vert,fragmentShader:Ep.linedashed_frag},depth:{uniforms:ad([Y.common,Y.displacementmap]),vertexShader:Ep.depth_vert,fragmentShader:Ep.depth_frag},normal:{uniforms:ad([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Ep.meshnormal_vert,fragmentShader:Ep.meshnormal_frag},sprite:{uniforms:ad([Y.sprite,Y.fog]),vertexShader:Ep.sprite_vert,fragmentShader:Ep.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ep.background_vert,fragmentShader:Ep.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:Ep.backgroundCube_vert,fragmentShader:Ep.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ep.cube_vert,fragmentShader:Ep.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ep.equirect_vert,fragmentShader:Ep.equirect_frag},distance:{uniforms:ad([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ep.distance_vert,fragmentShader:Ep.distance_frag},shadow:{uniforms:ad([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Ep.shadow_vert,fragmentShader:Ep.shadow_frag}};um.physical={uniforms:ad([um.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:Ep.meshphysical_vert,fragmentShader:Ep.meshphysical_frag};var dm={r:0,b:0,g:0},fm=new tr,pm=new cn;pm.set(-1,0,0,0,1,0,0,0,1);function mm(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dm,sd(e)),n.buffers.color.setClear(dm.r,dm.g,dm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new hc(1,1,1),new dd({name:`BackgroundCubeMaterial`,uniforms:id(um.backgroundCube.uniforms),vertexShader:um.backgroundCube.vertexShader,fragmentShader:um.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pm),l.material.toneMapped=fn.getTransfer(i.colorSpace)!==ut,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new Tu(2,2),new dd({name:`BackgroundMaterial`,uniforms:id(um.background.uniforms),vertexShader:um.background.vertexShader,fragmentShader:um.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fn.getTransfer(i.colorSpace)!==ut,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _m(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mo,s=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ym=256,bm=3,xm=20,Sm=256,Cm=16,wm=3,Tm=new W,Em=new G,eh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Em));let h=new lp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ym,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ym:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nm(e,!1,!1),n=Math.log2(e)-bm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`),this._integrationMaterial=rm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function th(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new em(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sa:xa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ih(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ah(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:yt(`WebGLInfo: Unknown draw mode:`,r)}}}}function oh(e,t,n){let r=new WeakMap,i=new Cn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new En(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ch={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lh(e,t,n,r,i,a){let o=new Tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lo;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new np(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ch[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var uh=new Sn,dh=new fc(1,1),fh=new pc(1),ph=new En,mh=new e,hh=new uc,gh=[],_h=[],vh=new Float32Array(16),yh=new Float32Array(9),bh=new Float32Array(4);function xh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gh[i];if(a===void 0&&(a=new Float32Array(i),gh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ch(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wh(e,t){let n=_h[t];n===void 0&&(n=new Int32Array(t),_h[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2fv(this.addr,t),Ch(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sh(n,t))return;e.uniform3fv(this.addr,t),Ch(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4fv(this.addr,t),Ch(n,t)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;bh.set(r),e.uniformMatrix2fv(this.addr,!1,bh),Ch(n,r)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;yh.set(r),e.uniformMatrix3fv(this.addr,!1,yh),Ch(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;vh.set(r),e.uniformMatrix4fv(this.addr,!1,vh),Ch(n,r)}}function ag(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2iv(this.addr,t),Ch(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3iv(this.addr,t),Ch(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4iv(this.addr,t),Ch(n,t)}}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2uiv(this.addr,t),Ch(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3uiv(this.addr,t),Ch(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4uiv(this.addr,t),Ch(n,t)}}function pg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pg(dh):uh,n.setTexture2D(t||a,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mh,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pg(fh):hh,n.setTextureCube(t||a,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ph,i)}function vg(e,t){e.uniform1fv(this.addr,t)}function yg(e,t){let n=xh(t,this.size,2);e.uniform2fv(this.addr,n)}function bg(e,t){let n=xh(t,this.size,3);e.uniform3fv(this.addr,n)}function xg(e,t){let n=xh(t,this.size,4);e.uniform4fv(this.addr,n)}function Sg(e,t){let n=xh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cg(e,t){let n=xh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wg(e,t){let n=xh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tg(e,t){e.uniform1iv(this.addr,t)}function Eg(e,t){e.uniform2iv(this.addr,t)}function e_(e,t){e.uniform3iv(this.addr,t)}function t_(e,t){e.uniform4iv(this.addr,t)}function n_(e,t){e.uniform1uiv(this.addr,t)}function r_(e,t){e.uniform2uiv(this.addr,t)}function i_(e,t){e.uniform3uiv(this.addr,t)}function a_(e,t){e.uniform4uiv(this.addr,t)}function o_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i),o;Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pg(dh):uh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mh,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i),o;Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pg(fh):hh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ph,a[e])}var u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Th;case 35664:return Eh;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return rg;case 35676:return ig;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return sg;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}(t.type)}},d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return vg;case 35664:return yg;case 35665:return bg;case 35666:return xg;case 35674:return Sg;case 35675:return Cg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return r_;case 36295:return i_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}(t.type)}},f_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p_=/(\w+)(\])?(\[|\.)?/g;function m_(e,t){e.seq.push(t),e.map[t.id]=t}function h_(e,t,n){let r=e.name,i=r.length;for(p_.lastIndex=0;;){let a=p_.exec(r),o=p_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m_(n,l===void 0?new u_(s,e,t):new d_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f_(s),m_(n,e)),n=e}}}var g_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function __(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v_=37297,y_=0,b_=new cn;function x_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var S_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},C_=new W;function w_(e){return e!==``}function T_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function t1(e){return e.replace(e1,n1)}function n1(e,t){let n=Ep[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={302:`ENVMAP_MODE_REFRACTION`},l1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(g+=`
`)):(h=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w_).join(`
`),g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ep.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=S_[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ep.colorspace_pars_fragment,function(e,t){let n=function(e){fn._getMatrix(b_,fn.workingColorSpace,e);let t=`mat3( ${b_.elements.map(e=>e.toFixed(4))} )`;switch(fn.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case ut:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fn.getLuminanceCoefficients(C_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${C_.x.toFixed(4)}, ${C_.y.toFixed(4)}, ${C_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w_).join(`
`)),o=t1(o),o=T_(o,n),o=E_(o,n),s=t1(s),s=T_(s,n),s=E_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=__(i,i.VERTEX_SHADER,v),x=__(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=x_(i,b,`vertex`),n=x_(i,x,`fragment`);yt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d1=0,f1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p1(e),t.set(e,n)),n}},p1=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function m1(e,t,n,r,i,a){let o=new fr,s=new f1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=um[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,z=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,B=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?st.length-1:null,envMapSize:F?st[0].width:null,aoMap:re,lightMap:I,bumpMap:L,normalMap:R,displacementMap:z,emissiveMap:ie,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:B,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&fn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&fn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=um[t];n=cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g1),r.length>1&&r.sort(t||_1),i.length>1&&i.sort(t||_1)}}}function y1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v1,e.set(t,[i])):n>=r.length?(i=new v1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new G};break;case`SpotLight`:n={position:new W,direction:new W,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var x1=0;function S1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function C1(e){let t=new b1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new tr,o=new tr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(S1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=x1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function w1(e){let t=new C1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function T1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new w1(e),t.set(n,[a])):r>=i.length?(a=new w1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`,t0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],n0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],r0=new tr,i0=new W,a0=new W;function o0(e,t,n){let r=new ec,i=new U,a=new U,s=new Cn,c=new hd,l=new gd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new dd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:E1,fragmentShader:e0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new lo;v.setAttribute(`position`,new ba(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new q(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){H(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Tn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new fc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=wc,f.map.depthTexture.magFilter=wc}else u.isPointLight?(f.map=new em(i.x),f.map.depthTexture=new pc(i.x,m)):(f.map=new Tn(i.x,i.y),f.map.depthTexture=new fc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=wc,f.map.depthTexture.magFilter=wc);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i0.setFromMatrixPosition(u.matrixWorld),e.position.copy(i0),a0.copy(e.position),a0.add(t0[t]),e.up.copy(n0[t]),e.lookAt(a0),e.updateMatrixWorld(),n.makeTranslation(-i0.x,-i0.y,-i0.z),r0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(r0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new Tn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s0(e,t){let n=new function(){let t=!1,n=new Cn,r=null,i=new Cn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new Cn().fromArray(te),F=new Cn().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),L(e.CULL_FACE),ae(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:yt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:yt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:yt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:yt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(z[n],z[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new U,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):ht(`canvas`)}function C(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lt:fn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){te(e.target)}function N(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ne(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ae(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=he(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ie(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[er]:e.REPEAT,[xo]:e.CLAMP_TO_EDGE,[Cc]:e.MIRRORED_REPEAT},R={[wc]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=wc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:wc),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ae(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=he(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ie(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=Cp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Cp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,pe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=pe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(l.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):yt(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&me(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ie(l,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}y.clear(),g.clear()}}function l0(e,t){return{convert:function(n,r=``){let i,a=fn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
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

}`,f0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dd({vertexShader:u0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Tu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p0=class extends St{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new f0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,j=new wf;j.viewport=new Cn;let ee=new wf;ee.viewport=new Cn;let M=[j,ee],N=new up,te=null,ne=null;function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;I(N,i);for(let e=0;e<a.length;e++)I(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let L=null,R=new wp;R.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new wf,o.layers.enable(n),o.viewport=new Cn,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},m0=new tr,h0=new cn;h0.set(-1,0,0,0,1,0,0,0,1);function g0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y0=null,b0=class{constructor(e={}){let{canvas:t=function(){let e=ht(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,L=null,R=null,z=null;this._outputColorSpace=ct;let ie=0,ae=0,oe=null,se=-1,ce=null,le=new Cn,ue=new Cn,de=null,fe=new G(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Cn(0,0,me,he),be=new Cn(0,0,me,he),xe=!1,Se=new ec,Ce=new nc,we=!1,Te=!1,Ee=new tr,et=new W,tt=new Cn,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let B=n;function at(e,n){return t.getContext(e,n)}let ot,st,V,lt,ut,dt,ft,pt,gt,vt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,U,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),B===null){let t=`webgl2`;if((B=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),yt(`WebGLRenderer: `+e.message),e}function on(){ot=new nh(B),ot.init(),rn=new l0(B,ot),st=new _m(B,ot,e,rn),V=new s0(B,ot),st.reversedDepthBuffer&&b&&V.buffers.depth.setReversed(!0),L=B.createFramebuffer(),R=B.createFramebuffer(),z=B.createFramebuffer(),lt=new ah(B),ut=new h1,dt=new c0(B,ot,V,ut,st,rn,lt),ft=new th(F),pt=new Tp(B),U=new hm(B,pt),gt=new rh(B,pt,lt,U),vt=new sh(B,gt,pt,U,lt),en=new oh(B,st,dt),wt=new vm(ut),bt=new m1(F,ft,ot,st,U,wt),xt=new g0(F,ut),St=new y1,Ct=new T1(ot),Et=new mm(F,ft,V,vt,S,u),Tt=new o0(F,vt,st),an=new _0(B,lt,st,V),tn=new gm(B,ot,lt),nn=new ih(B,ot,lt),lt.programs=bt.programs,F.capabilities=st,F.extensions=ot,F.properties=ut,F.renderLists=St,F.shadowMap=Tt,F.state=V,F.info=lt}C!==1009&&(P=new lh(C,t.width,t.height,s,r,i));let sn=new p0(F,B);function cn(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),re=!0}function ln(){_t(`WebGLRenderer: Context Restored.`),re=!1;let e=lt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;on(),lt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function un(e){yt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=ut.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),ut.remove(e)}(t)}function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),we===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=sn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){sn.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)yt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),V.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),V.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){V.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=w.has(t)}if(e){let e=oe.texture.type,t=T.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferuiv(B.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),P!==null&&P.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),dt.dispose(),ut.dispose(),ft.dispose(),vt.dispose(),gt.dispose(),U.dispose(),an.dispose(),bt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,hn),sn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=nt),dt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=oe===null?F.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:fn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ut.get(r),x=N.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ut.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(V.useProgram(w.program)&&(D=E=T=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,dt),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,dt),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,dt));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&en.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(y0===null&&(y0=new ms(v0,16,16,k,g),y0.name=`DFG_LUT`,y0.minFilter=o,y0.magFilter=o,y0.wrapS=xo,y0.wrapT=xo,y0.generateMipmaps=!1,y0.needsUpdate=!0),y0)),E){if(O.setValue(B,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&xt.refreshFogUniforms(A,a),xt.refreshMaterialUniforms(A,r,ge,he,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}g_.upload(B,er(b),A,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g_.upload(B,er(b),A,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;U.setup(i,r,c,n,l);let _,v=tn;if(l!==null&&(_=pt.get(l),(v=nn).setIndex(_)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*it()),v.setMode(B.LINES)):v.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*it()),i.isLineSegments?v.setMode(B.LINES):i.isLineLoop?v.setMode(B.LINE_LOOP):v.setMode(B.LINE_STRIP)}else i.isPoints?v.setMode(B.POINTS):i.isSprite&&v.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pt.get(l).bytesPerElement:1,o=ut.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),N=Ct.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),I!==null&&I.updateLights(N.state.lightsArray),Te=this.localClippingEnabled,(we=wt.init(this.clippingPlanes,Te))===!0&&wt.setGlobalState(this.clippingPlanes,t),I!==null&&Tt.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),N=ne.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ut.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new wp;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=vt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,tt.z,s,t)}}else a.visible&&M.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),we===!0&&wt.setGlobalState(F.clippingPlanes,n),r&&V.viewport(le.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new Tn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),(pe=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),rt&&Et.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),we===!0&&wt.setGlobalState(F.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=nt);let r=ut.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=ut.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=ut.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,sn.setAnimationLoop(e),e===null?_n.stop():_n.start()},sn.addEventListener(`sessionstart`,hn),sn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){yt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=P!==null&&(oe===null||n)&&P.begin(F,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,oe),N=Ct.get(e,ne.length),N.init(t),N.state.textureUnits=dt.getTextureUnits(),ne.push(N),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,mt,t.reversedDepth),Te=this.localClippingEnabled,we=wt.init(this.clippingPlanes,Te),M=St.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),M.finish(),I!==null&&I.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(_e,ve),(rt=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Et.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&wt.beginShadows();let i=N.state.shadowsArray;if(Tt.render(i,e,t),we===!0&&wt.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);rt&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(M,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),rt&&Et.render(e),yn(M,e,t)}oe!==null&&ae===0&&(dt.updateMultisampleRenderTarget(oe),dt.updateRenderTargetMipmap(oe)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),U.resetDefaultState(),se=-1,ce=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],dt.setTextureUnits(N.state.textureUnits),we===!0&&wt.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=ut.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ut.get(e.texture).__webglTexture=t,ut.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ut.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=ut.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,V.viewport(le),V.scissor(ue),V.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,ut.get(e.texture).__webglTexture,ut.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ut.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ut.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?ut.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=L),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(le),V.scissor(ue),V.setScissorTest(de),i){let r=ut.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ut.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ut.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ut.get(e),r=ut.get(t),h=ut.get(n.__renderTarget),g=ut.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ut.has(e)){let n=ut.get(e),r=ut.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,R),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){ut.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,V.reset(),U.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=fn._getUnpackColorSpace()}},x0=new W(0,1,0),S0=new Cn(1,1,1,.01);x0.clone=function(){return this},S0.clone=function(){return this};for(let e in um){let t=um[e].uniforms;t.fogColor&&(t.fogSunDir={value:x0},t.fogSun={value:S0})}var C0=Ep;C0.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogView;
#endif`,C0.fog_vertex=`#ifdef USE_FOG
vFogView = mvPosition.xyz;
#endif`,C0.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFogView; uniform vec3 fogColor; uniform float fogDensity; uniform vec3 fogSunDir; uniform vec4 fogSun;
vec4 fogAt(){ float d=length(vFogView); vec3 w=(vec4(vFogView/d,0.)*viewMatrix).xyz; float dy=w.y*d*fogSun.w;
 float hf=exp(-max(cameraPosition.y,0.)*fogSun.w)*(abs(dy)>.001?(1.-exp(-dy))/dy:1.);
 float f=1.-exp(-fogDensity*d*clamp(hf*1.6,.25,3.));
 float s=pow(max(dot(w,fogSunDir),0.),5.);
 return vec4(mix(fogColor,fogSun.rgb,s*.75),f); }
#endif`,C0.fog_fragment=`#ifdef USE_FOG
vec4 fogV=fogAt(); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogV.rgb, fogV.a);
#endif`;var w0={ssC:{value:null},ssD:{value:null},ssM:{value:new tr},ssP:{value:new U(.2,9e3)},ssOn:{value:0}},T0=(e,t)=>`uniform sampler2D ssC; uniform sampler2D ssD; uniform mat4 ssM; uniform vec2 ssP; uniform float ssOn;
float ssZ(vec2 u){ return ssP.x*ssP.y/(ssP.y-texture2D(ssD,u).r*(ssP.y-ssP.x)); }
vec4 ssTrace(vec3 P, vec3 R, float jit){ if(ssOn<.5) return vec4(0.); vec4 A=ssM*vec4(P,1.), B=ssM*vec4(R,0.); A.xy=A.xy*.5+A.w*.5; B.xy=B.xy*.5+B.w*.5; float t=.2+.1*jit, pt=0.; vec2 u=vec2(-1.);
 for(int i=0;i<${e};i++){ float w=A.w+B.w*t; if(w<=0.) return vec4(0.); vec2 q=(A.xy+B.xy*t)/w; if(q.x<.002||q.x>.998||q.y<.002||q.y>.998) return vec4(0.); u=q; float d=ssZ(u);
  if(d<w-.03&&w-d<1.5+t*.5){ float a=pt,b=t,df=9.; for(int k=0;k<4;k++){ float m=(a+b)*.5, e=A.w+B.w*m; vec2 v=(A.xy+B.xy*m)/e; float dz=e-ssZ(v); if(dz>.015){ b=m; df=dz; u=v; } else a=m; } if(df<.12+t*.05){ vec2 g=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(1.),vec2(.91),u); return vec4(min(texture2D(ssC,u).rgb,vec3(3.)),g.x*g.y); } }
  pt=t; t*=${t.toFixed(3)}; }
 vec2 g=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(1.),vec2(.91),u); return ssZ(u)>ssP.y*.9?vec4(min(texture2D(ssC,u).rgb,vec3(3.)),g.x*g.y):vec4(0.); }`,E0={low:{ssr:[12,1.7,40],label:`Thấp`,scale:.7,shadow:1024,msaa:0,bloom:3,trees:.5,treeNear:90,grass:0,grassFar:0,ai:4,mirror:!1,parts:250,aniso:2,sky:768},medium:{ssr:[15,1.62,70],label:`Vừa`,scale:.78,shadow:1024,msaa:2,bloom:4,trees:.75,treeNear:130,grass:.35,grassFar:70,ai:5,mirror:3,parts:400,aniso:4,sky:1024},high:{ssr:[24,1.36,120],label:`Cao`,scale:1,shadow:2048,msaa:4,bloom:5,trees:1,treeNear:190,grass:.8,grassFar:100,ai:7,mirror:2,parts:700,aniso:8,sky:1536},ultra:{ssr:[32,1.27,160],label:`Cực cao`,scale:1.25,shadow:4096,msaa:4,bloom:6,trees:1.35,treeNear:280,grass:1.3,grassFar:140,ai:7,mirror:2,parts:1e3,aniso:16,sky:2048}},ev=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,tv=new q(new Tu(2,2));tv.frustumCulled=!1;var nv=new pi;nv.add(tv);var rv=new np(-1,1,1,-1,0,1),iv=(e,t)=>new dd({vertexShader:ev,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),av=class{constructor(e){this.r=new b0({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=0,this.r.info.autoReset=!1,this.dyn=1,this.q=E0.medium,this.auto=!0,this.acc=0,this.cnt=0;let t=()=>({value:null});this.mDown=iv(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(60.)); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); } return c; }
      void main(){ vec3 c=s(vec2(0.))*4.+s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)); gl_FragColor=vec4(c/8.,1.); }`,{t:t(),px:{value:new U},first:{value:0}}),this.mUp=iv(`varying vec2 vUv; uniform sampler2D t; uniform sampler2D b; uniform vec2 px;
      void main(){ vec3 c=vec3(0.); c+=texture2D(t,vUv+px*vec2(-1.,0.)).rgb*2.+texture2D(t,vUv+px*vec2(1.,0.)).rgb*2.+texture2D(t,vUv+px*vec2(0.,1.)).rgb*2.+texture2D(t,vUv+px*vec2(0.,-1.)).rgb*2.;
      c+=texture2D(t,vUv+px*vec2(-1.,-1.)).rgb+texture2D(t,vUv+px*vec2(1.,1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb; gl_FragColor=vec4(c/12.*.82+texture2D(b,vUv).rgb,1.); }`,{t:t(),b:t(),px:{value:new U}}),this.mOut=iv(`varying vec2 vUv; uniform sampler2D t; uniform sampler2D bl; uniform sampler2D br; uniform vec2 sun; uniform vec3 sunCol; uniform float sunVis, expo, blur, time, hit, aspect, sat, fade, con, fx; uniform vec3 tint; uniform vec2 px;
      float lm(vec3 c){ c=min(c*expo,vec3(4.)); return sqrt(dot(c,vec3(.299,.587,.114))); }
      vec3 aa(vec2 u){ vec3 m=texture2D(t,u).rgb; if(fx<.5) return m; vec3 a=texture2D(t,u+px*vec2(-.5,-.5)).rgb,b=texture2D(t,u+px*vec2(.5,-.5)).rgb,c=texture2D(t,u+px*vec2(-.5,.5)).rgb,d=texture2D(t,u+px*vec2(.5,.5)).rgb; float A=lm(a),B=lm(b),C=lm(c),D=lm(d),M=lm(m),mn=min(M,min(min(A,B),min(C,D))),mx=max(M,max(max(A,B),max(C,D))); if(mx-mn<max(.05,mx*.11)) return m; vec2 r=vec2(-((A+B)-(C+D)),(A+C)-(B+D)); float q=1./(min(abs(r.x),abs(r.y))+.03); r=clamp(r*q,-6.,6.)*px; vec3 e=.5*(texture2D(t,u+r*(1./3.-.5)).rgb+texture2D(t,u+r*(2./3.-.5)).rgb); vec3 f=e*.5+.25*(texture2D(t,u-r*.5).rgb+texture2D(t,u+r*.5).rgb); float F=lm(f); return (F<mn||F>mx)?e:f; }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){ vec2 c=vUv-.5; float n=h(gl_FragCoord.xy+fract(time)*61.); vec3 col=vec3(0.);
        float r=dot(c,c); 
        if(blur>.004){ float a=blur*smoothstep(.03,.4,r); for(int i=0;i<7;i++){ float k=(float(i)+n*.7)/7.; col+=texture2D(t,vUv-c*a*k).rgb; } col/=7.; } else col=aa(vUv);
        if(hit>.01){ col.r=mix(col.r,texture2D(t,vUv+c*.02*hit).r,.9); col.b=mix(col.b,texture2D(t,vUv-c*.02*hit).b,.9); }
        col+=texture2D(bl,vUv).rgb*.11;
        if(sunVis>.01){ vec2 d=(sun-vUv)/12.; vec2 p=vUv+d*(.3+n*.5); vec3 g=vec3(0.); float w=1.; for(int i=0;i<12;i++){ g+=min(texture2D(br,p).rgb,vec3(3.))*w; w*=.91; p+=d; } col+=g/12.*sunCol*sunVis*.55; }
        col*=expo; col=aces(col);
        float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,sat); col*=tint; col=mix(col,col*col*(3.-2.*col),con);
        col*=1.-r*.62; col=mix(col,vec3(.25,0.,0.),hit*r*.5);
        col=mix(12.92*col,1.055*pow(max(col,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,col));
        gl_FragColor=vec4((col+(n-.5)*.012)*fade,1.); }`,{t:t(),bl:t(),br:t(),sun:{value:new U},sunCol:{value:new G},sunVis:{value:0},expo:{value:1},blur:{value:0},time:{value:0},hit:{value:0},aspect:{value:1},sat:{value:1.12},con:{value:.22},fx:{value:0},px:{value:new U},tint:{value:new W(1,1,1)},fade:{value:1}}),this.resize(),addEventListener(`resize`,()=>this.resize())}setQuality(e){this.qName=e,this.q=E0[e],this.dyn=1,this.try=null,this.hold=0,this.resize()}resize(){let e=Math.max(innerWidth,64),t=Math.max(innerHeight,64);this.w=e,this.h=t,this.r.setPixelRatio(1),this.r.setSize(e,t,!1);let n=this.useSSR&&this.q.msaa<=2?0:this.q.msaa;this.mOut.uniforms.fx.value=+!n;let r=this.q.scale*(this.useSSR&&this.qName===`medium`?.94:1)*this.dyn*Math.min(devicePixelRatio,matchMedia(`(pointer: coarse)`).matches?1.75:1.5),i=Math.max(2,Math.round(e*r)),a=Math.max(2,Math.round(t*r));this.rt?.dispose(),this.rt2?.dispose(),w0.ssOn.value=0,this.hist=!1,this.b?.forEach(e=>e.dispose()),this.u?.forEach(e=>e.dispose());let o={type:g,depthBuffer:!1},s=()=>new Tn(i,a,{type:g,samples:n,depthTexture:this.useSSR?new fc(i,a,m):null});this.rt=s(),this.rt2=this.useSSR?s():null,this.b=[],this.u=[];let c=i,l=a;for(let e=0;e<this.q.bloom;e++)c=Math.max(2,c>>1),l=Math.max(2,l>>1),this.b.push(new Tn(c,l,o)),this.u.push(new Tn(c,l,o))}setSSR(e){(e=!!e&&this.qName!==`low`)!=!!this.useSSR&&(this.useSSR=e,this.resize())}pass(e,t){tv.material=e,this.r.setRenderTarget(t),this.r.render(nv,rv)}grade(e){let t=this.mOut.uniforms;t.sat.value=e?.sat??1.12,t.con.value=e?.con??.22,t.tint.value.set(...e?.tint??[1,1,1])}adapt(e,t=!1){if(this.acc+=e,this.cnt++,this.acc<1.5)return;let n=this.cnt/this.acc;if(this.acc=0,this.cnt=0,this.fps=n,this.cap=Math.max(this.cap??0,n),t||!this.auto)return;if(this.hold>0){this.hold--;return}let r=Math.min(58,this.cap*.95),i=this.dyn;if(this.try){let e=this.try;if(this.try=null,n<e.fps*1.07){this.dyn=e.dyn,this.hold=12,this.resize();return}}n<r*.8?(i=Math.max(.5,i*.85))<this.dyn-.02&&(this.try={fps:n,dyn:this.dyn}):n>r*.97&&i<1&&(i=Math.min(1,i*1.08)),Math.abs(i-this.dyn)>.02&&(this.dyn=i,this.resize())}render(e,t,n){let r=this.r,i=this.b,a=this.u,o=this.mOut.uniforms;r.info.reset(),this.rt2&&([this.rt,this.rt2]=[this.rt2,this.rt],w0.ssC.value=this.rt2.texture,w0.ssD.value=this.rt2.depthTexture,w0.ssOn.value=+!!this.hist),r.setRenderTarget(this.rt),r.render(e,t),this.rt2&&(w0.ssM.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),w0.ssP.value.set(t.near,t.far),this.hist=!0,w0.ssOn.value=0),this.sceneCalls=r.info.render.calls,this.sceneTris=r.info.render.triangles;let s=this.rt;i.forEach((e,t)=>{let n=this.mDown.uniforms;n.t.value=s.texture,n.px.value.set(1/s.width,1/s.height),n.first.value=+!t,this.pass(this.mDown,e),s=e});let c=i[i.length-1];for(let e=i.length-2;e>=0;e--){let t=this.mUp.uniforms;t.t.value=c.texture,t.b.value=i[e].texture,t.px.value.set(1/c.width,1/c.height),this.pass(this.mUp,a[e]),c=a[e]}o.t.value=this.rt.texture,o.px.value.set(1/this.rt.width,1/this.rt.height),o.bl.value=c.texture,o.br.value=(a[1]??i[1]).texture,o.time.value+=n,o.aspect.value=this.w/this.h,this.pass(this.mOut,null)}},X=(e,t,n)=>e<t?t:e>n?n:e,Z=(e,t,n)=>e+(t-e)*n,ov=(e,t,n)=>{let r=X((n-e)/(t-e),0,1);return r*r*(3-2*r)},sv=(e,t,n,r)=>Z(e,t,1-Math.exp(-n*r)),cv=e=>{for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e};function lv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var uv=class{constructor(e){let t=lv(e),n=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}this.p=new Uint8Array(512);for(let e=0;e<512;e++)this.p[e]=n[e&255];this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let e=0;e<256;e++){let n=t()*Math.PI*2;this.gx[e]=Math.cos(n),this.gy[e]=Math.sin(n)}}get(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=n&255,l=r&255,u=this.p,d=(e,t,n)=>this.gx[e]*t+this.gy[e]*n,f=u[u[c]+l],p=u[u[c+1]+l],m=u[u[c]+l+1],h=u[u[c+1]+l+1];return Z(Z(d(f,i,a),d(p,i-1,a),o),Z(d(m,i,a-1),d(h,i-1,a-1),o),s)*1.5}fbm(e,t,n=5){let r=0,i=.5,a=1;for(let o=0;o<n;o++)r+=i*this.get(e*a+o*17.3,t*a-o*9.1),a*=2.03,i*=.5;return r}ridge(e,t,n=5){let r=0,i=.5,a=1,o=1;for(let s=0;s<n;s++){let n=1-Math.abs(this.get(e*a+s*11.7,t*a+s*5.3));n*=n*o,o=X(n*1.6,0,1),r+=i*n,a*=2.07,i*=.5}return r}},dv=[[-7e3,-420],[-1400,-400],[-950,-330],[-720,-334],[-520,-414],[-330,-364],[-150,-434],[60,-464],[260,-394],[450,-424],[640,-368],[800,-290],[1e3,-200],[1500,-330],[7e3,-380]],fv=[[-7e3,-500],[-1400,-480],[-950,-400],[-700,-392],[-480,-462],[-280,-395],[-80,-484],[150,-515],[360,-436],[600,-470],[780,-420],[900,-250],[1100,-140],[1500,-260],[7e3,-300]],pv=e=>mv(dv,e);function mv(e,t){let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=e[n],[a,o]=e[n+1],s=X((t-r)/(a-r),0,1);return Z(i,o,s*s*(3-2*s))}var hv=(e,t,n,r)=>ov(n,r,Math.hypot(e,t)),gv=[{id:`city`,wet:1,ai:.92,grade:{sat:1.06,con:.32,tint:[.98,1,1.03]},name:`Thành phố Neon`,tag:`Đêm · mặt đường ướt`,desc:`Đường phố hẹp, góc cua vuông, tường bê tông sát mép đường.`,seed:11,halfWidth:8,grip:.95,offGrip:.8,offDrag:.3,laps:2,surface:`asphalt`,stripW:4,sink:.25,blend:20,points:function(e,t){let n=[],r=e.length;for(let i=0;i<r;i++){let a=e[(i+r-1)%r],o=e[i],s=e[(i+1)%r],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=[(a[0]-o[0])/c,(a[1]-o[1])/c],d=[(s[0]-o[0])/l,(s[1]-o[1])/l],f=[o[0]+(u[0]+d[0])*t,o[1]+(u[1]+d[1])*t];for(let e=0;e<=6;e++){let r=e/6*Math.PI/2;n.push([f[0]-d[0]*t*Math.cos(r)-u[0]*t*Math.sin(r),f[1]-d[1]*t*Math.cos(r)-u[1]*t*Math.sin(r)])}let p=l-60,m=Math.floor(p/30);for(let e=1;e<m;e++)n.push([o[0]+d[0]*(t+p*e/m),o[1]+d[1]*(t+p*e/m)])}return n}([[-330,-440],[330,-440],[330,-110],[110,-110],[110,110],[440,110],[440,440],[-110,440],[-110,220],[-440,220],[-440,-220],[-330,-220]],30),base:(e,t,n)=>hv(t,n,1500,4200)*(120+420*e.ridge(t/1500,n/1500,4)),barrier:()=>`concrete`,sky:{az:250,el:8,sun:0x9db4ff,sunI:.55,zenith:329487,mid:1251896,horizon:5913187,glow:8014490,ground:658194,cloud:.42,cloudLit:4865894,cloudDark:1184543,stars:1,night:1},fog:{color:2761024,density:.0011,height:.02,sun:5322347},env:.9,exposure:1.15,weather:`drizzle`},{id:`desert`,wet:.5,town:[5,108],tun:[215,312],style:`adobe`,mist:[.86,.62,.42,.16],grade:{sat:.98,con:.38,tint:[1.02,1,.96]},name:`Sa mạc Đỏ`,tag:`Chiều vàng · tốc độ cao`,desc:`Khúc cua rộng chạy ga lớn giữa núi mặt bàn và cồn cát.`,seed:23,halfWidth:7.5,grip:1.05,offGrip:.62,offDrag:1.6,laps:2,surface:`asphalt`,stripW:12,sink:.6,blend:55,dust:0xc98d5a,points:[[-600,-200],[-450,-480],[-100,-560],[200,-430],[420,-540],[680,-380],[640,-60],[400,60],[460,300],[680,460],[480,660],[120,600],[-60,380],[-300,330],[-380,560],[-620,520],[-720,180]],base:(e,t,n)=>{let r=9*(1-Math.abs(e.get(t/170+e.get(t/400,n/400)*.8,n/260)))+14*e.fbm(t/600,n/600,3),i=e.fbm(t/620+40,n/620,4),a=ov(.17,.21,i)*60+ov(.27,.3,i)*45+ov(.37,.4,i)*40,o=hv(t,n,1100,2400),s=e.fbm(t/1300+7,n/1300,5);return 14+r+a*(.55+o)+o*(ov(.05,.1,s)*150+ov(.18,.22,s)*140)+a*.08*e.fbm(t/30,n/30,3)},barrier:(e,t)=>Math.abs(e)>1/75?`rail`:null,sky:{az:235,el:17,sun:0xffc98a,sunI:4.2,zenith:3430796,mid:9215412,horizon:0xf0c898,glow:0xffb06a,ground:0xa66a42,cloud:.5,cloudLit:0xffdcb8,cloudDark:8021618,stars:0},fog:{color:0xdcb591,density:22e-5,height:.004,sun:0xffc88a},env:.85,exposure:1,weather:`dust`},{id:`forest`,wet:.95,town:[5,115],tun:[385,482],style:`timber`,kerbs:!0,mist:[.72,.72,.68,.34],grade:{sat:.98,con:.38,tint:[1.02,1,.97]},name:`Rừng Thu`,tag:`Sáng sớm · sương mỏng`,desc:`Đường nhấp nhô uốn lượn giữa rừng lá đỏ và hồ nước.`,seed:37,halfWidth:6.5,grip:1,offGrip:.6,offDrag:1.5,laps:2,surface:`asphalt`,stripW:12,sink:.6,blend:45,dust:8022608,water:2,waterColor:[864051,2906704],points:[[-500,-400],[-250,-520],[0,-400],[180,-530],[430,-470],[520,-230],[330,-90],[420,130],[600,300],[430,520],[180,430],[30,560],[-230,520],[-260,290],[-60,170],[-120,-30],[-350,20],[-560,180],[-660,-60]],base:(e,t,n)=>20+34*e.fbm(t/420,n/420,5)-30*Math.exp(-((t-130)**2+(n-270)**2)/9e3)-34*Math.exp(-((t+420)**2+(n+190)**2)/12e3)-32*Math.exp(-((t-230)**2+(n+300)**2)/7e3)+hv(t,n,950,3200)*(60+980*e.ridge(t/1400,n/1400,6)),barrier:(e,t)=>Math.abs(e)>1/70||t>5?`wood`:null,sky:{az:110,el:21,sun:0xffdcae,sunI:3,zenith:5205904,mid:0x9aaeb8,horizon:0xeedcbe,glow:0xffd49a,ground:5131312,cloud:.58,cloudLit:0xfbeedb,cloudDark:7897740,stars:0},fog:{color:0xc7d0cf,density:55e-5,height:.012,sun:0xffdca6},env:.95,exposure:1.12,weather:`leaves`},{id:`snow`,ai:.97,wet:.8,town:[5,100],tun:[170,267],style:`chalet`,mist:[.8,.86,.93,.36],grade:{sat:.92,con:.36,tint:[.98,1,1.03]},name:`Núi Tuyết`,tag:`Trời trong · đường trơn`,desc:`Mặt đường phủ tuyết nén, dễ trượt đuôi, có hồ đóng băng.`,seed:51,halfWidth:7.5,grip:.66,offGrip:.45,offDrag:1.9,laps:2,surface:`snow`,stripW:12,sink:.6,blend:45,dust:0xf4f8ff,water:4,waterColor:[0x9cc6d8,0xd7edf5],ice:!0,points:[[-480,-480],[-150,-400],[80,-560],[380,-500],[560,-260],[380,-60],[560,160],[500,430],[220,520],[60,300],[-160,260],[-240,480],[-520,500],[-620,220],[-440,20],[-620,-200]],base:(e,t,n)=>26+36*e.fbm(t/460,n/460,5)-44*Math.exp(-((t+10)**2+(n+80)**2)/42e3)+hv(t,n,850,2500)*(90+1150*e.ridge(t/1500+3,n/1500,6)),barrier:(e,t)=>Math.abs(e)>1/70||t>5?`snowbank`:null,sky:{az:150,el:24,sun:0xfff0dc,sunI:3.3,zenith:2055600,mid:7843552,horizon:0xdcebf7,glow:0xfff0d8,ground:0xc4d4e4,cloud:.52,cloudLit:0xffffff,cloudDark:8688806,stars:0},fog:{color:0xc8dcee,density:25e-5,height:.006,sun:0xfff0d8},env:.8,exposure:.84,weather:`snow`},{id:`pass`,ai:.95,wet:.9,town:[5,100],tun:[1045,1142],style:`onsen`,mist:[.85,.6,.6,.34],grade:{sat:1,con:.36,tint:[1.02,.99,.99]},name:`Đèo Hoàng Hôn`,tag:`Hoàng hôn · cua tay áo`,desc:`Leo đèo qua các cua tay áo liên tiếp rồi đổ dốc, hoa anh đào hai bên.`,seed:67,halfWidth:6,grip:1.05,offGrip:.6,offDrag:1.4,laps:2,surface:`asphalt`,stripW:11,sink:.7,blend:32,dust:9074016,water:-8,waterColor:[1848656,4154488],points:[[100,-570],[-180,-575],[-440,-555],[-540,-485],[-440,-420],[-130,-405],[-45,-340],[-130,-275],[-440,-262],[-535,-192],[-440,-125],[-150,-110],[-60,-40],[-150,35],[-420,80],[-520,200],[-380,330],[-100,400],[200,440],[460,360],[560,180],[430,40],[310,-70],[420,-190],[600,-290],[530,-470],[330,-560]],base:(e,t,n)=>{let r=125*ov(-760,560,n),i=Math.hypot(t,n);return 18+r*1.15+26*e.fbm(t/260,n/260,5)+hv(t,n,750,2600)*(60+900*e.ridge(t/1500+9,n/1500,6))*(n<-650&&Math.abs(t)<2600?Z(1,.12,ov(-650,-1200,n)*ov(2600,1200,Math.abs(t))):1)-60*ov(-640,-900,n)*ov(1500,700,i-300)},barrier:()=>`rail`,sky:{az:192,el:9,sun:0xffa566,sunI:3.8,zenith:2572412,mid:0x9a7fa8,horizon:0xffb27a,glow:0xff8a4a,ground:5915712,cloud:.62,cloudLit:0xffbc92,cloudDark:5654122,stars:.15},fog:{color:0xcf9a94,density:33e-5,height:.006,sun:0xffac70},env:.95,exposure:1.14,weather:`petals`},{id:`coast`,wet:.55,town:[5,112],tun:[1170,1267],style:`riviera`,kerbs:!0,mist:[.85,.9,.93,.16],grade:{sat:1,con:.34,tint:[1.01,1,.99]},name:`Vịnh Ngọc`,tag:`Ban trưa · biển nhiệt đới`,desc:`Đường ven biển lộng gió, hàng dừa, làng trắng trên đồi.`,seed:83,halfWidth:7,grip:1.08,offGrip:.65,offDrag:1.4,laps:2,surface:`asphalt`,stripW:12,sink:.6,blend:40,dust:0xd8c294,water:0,waterColor:[282734,3130557],sea:!0,points:[[-700,-330],[-480,-400],[-280,-330],[-80,-420],[150,-450],[360,-370],[600,-400],[740,-220],[620,-20],[400,40],[300,220],[90,260],[-60,110],[-260,90],[-380,270],[-600,250],[-740,40]],base:(e,t,n)=>{let r=n-(e=>mv(fv,e))(t)+12*e.fbm(t/90,n/90,3);return r<0?Math.max(-26,r*.1)+hv(t,n,1700,2600)*Math.max(0,e.fbm(t/700+3,n/700,4)-.2)*900:Math.min(r*.09,2.2)+7*ov(22,52,r)+70*ov(90,900,r)+ov(60,400,r)*34*e.fbm(t/330,n/330,5)+hv(t,n,1e3,3e3)*ov(100,900,r)*560*e.ridge(t/1500,n/1500,5)},minRoad:7,barrier:(e,t,n)=>n?`stone`:Math.abs(e)>1/70||t>5?`rail`:null,sky:{az:205,el:48,sun:0xfff1dc,sunI:3.9,zenith:1202094,mid:5218524,horizon:0xcfe8f2,glow:0xfff4dc,ground:9083512,cloud:.53,cloudLit:0xffffff,cloudDark:8492196,stars:0},fog:{color:0xbcdcea,density:2e-4,height:.004,sun:0xfff2dc},env:.85,exposure:.92,weather:null},{id:`lake`,style:`lake`,kerbs:!0,mist:[.62,.66,.67,.35],name:`Hồ Sương Chiều`,tag:`Sau mưa · đường ướt`,desc:`Đường ven hồ dưới chân núi tuyết, qua làng cổ lát đá rồi chui hầm xuyên núi.`,seed:29,halfWidth:6.5,grip:.98,offGrip:.6,offDrag:1.5,laps:2,surface:`asphalt`,stripW:11,sink:.6,blend:22,dust:6971984,water:0,waterColor:[731692,2840144],lake:!0,wet:1,minRoad:5,ai:.96,points:[[-720,-296],[-520,-376],[-330,-326],[-150,-396],[60,-426],[260,-356],[450,-386],[640,-326],[720,-150],[600,10],[400,-20],[230,90],[60,70],[-130,120],[-330,95],[-520,170],[-700,60],[-790,-120]],village:(e,t)=>t<-200&&e>-190&&e<250,tunnel:(e,t)=>t>-60&&e>-310&&e<20,base:(e,t,n)=>{let r=n-pv(t)+7*e.fbm(t/70,n/70,3),i=Math.hypot(t,n),a=(r,i,a,o)=>o*Math.exp(-((t-r)**2+(n-i)**2)/(a*a))*(.75+.6*e.ridge(t/260,n/260,4)),o=ov(900,2700,i)*(60+1500*e.ridge(t/1500+4,n/1500,6))*(n<-500?ov(-1100,-2300,n)+ov(1300,2300,Math.abs(t))*.8:1);return r<0?Math.max(-20,r*.14)+o+a(-820,-1e3,260,170)+a(900,-1050,300,130):Math.min(r*.1,2.4)+4*ov(16,36,r)+30*ov(48,96,r)*(t>-230&&t<290&&n<-150?.35:1)+75*ov(90,620,r)+ov(60,300,r)*34*e.fbm(t/240,n/240,5)+o},barrier:(e,t,n)=>n||t>4?`rail`:`kerb`,sky:{az:215,el:30,sun:0xfff0dc,sunI:1.5,zenith:6122104,mid:9148064,horizon:0xc9cdca,glow:0xe8e0cc,ground:3817272,cloud:.66,cloudLit:0xd8dad8,cloudDark:5923436,stars:0},fog:{color:0xa3adae,density:36e-5,height:.011,sun:0xcfcbbc},env:1.15,exposure:1.38,weather:`leaves`,grade:{sat:.95,con:.4,tint:[.97,1,1.02]}}],_v=40,vv=class{constructor(e){this.map=e,this.hw=e.halfWidth,this.noise=new uv(e.seed);let t=new rl(e.points.map(([e,t])=>new W(e,0,t)),!0,`centripetal`);t.arcLengthDivisions=3e3;let n=t.getLength(),r=this.n=Math.round(n/3),i=t.getSpacedPoints(r).slice(0,r);{let t=i.map((e,t)=>{let n=i[(t+1)%r];return Math.atan2(n.x-e.x,n.z-e.z)}),n=t.map((e,n)=>{let i=t[(n+1)%r]-e;return Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))}),a=1e9,o=0;for(let t=0;t<r;t++){let s=0;for(let a=-30;a<=45;a++){let o=i[(t+a+r)%r];s+=n[(t+a+r)%r]+ +!!e.tunnel?.(o.x,o.z)}s<a-1e-4&&(a=s,o=t)}i=i.slice(o).concat(i.slice(0,o))}let a=()=>new Float32Array(r);this.x=a(),this.z=a(),this.y=a(),this.tx=a(),this.tz=a(),this.lx=a(),this.lz=a(),this.k=a(),this.slope=a(),this.bank=a(),i.forEach((e,t)=>{this.x[t]=e.x,this.z[t]=e.z}),this.length=0;for(let e=0;e<r;e++){let t=(e+1)%r;this.length+=Math.hypot(this.x[t]-this.x[e],this.z[t]-this.z[e])}this.ds=this.length/r;for(let e=0;e<r;e++){let t=(e+r-1)%r,n=(e+1)%r,i=this.x[n]-this.x[t],a=this.z[n]-this.z[t],o=Math.hypot(i,a);this.tx[e]=i/o,this.tz[e]=a/o,this.lx[e]=a/o,this.lz[e]=-i/o}let o=a();for(let e=0;e<r;e++){let t=(e+r-1)%r,n=(e+1)%r;o[e]=(this.tx[n]*this.tz[t]-this.tz[n]*this.tx[t])/(2*this.ds)}this.k=this.smooth(o,2);let s=a();for(let t=0;t<r;t++)s[t]=Math.max(e.base(this.noise,this.x[t],this.z[t]),e.minRoad??(e.water??-1e9)+4);s=this.smooth(s,14);let c=.115*this.ds,l=s.slice(),u=s.slice();for(let e=0;e<2;e++){for(let e=0;e<r;e++){let t=(e+1)%r;l[t]=Math.min(l[t],l[e]+c),u[t]=Math.max(u[t],u[e]-c)}for(let e=r-1;e>=0;e--){let t=(e+1)%r;l[e]=Math.min(l[e],l[t]+c),u[e]=Math.max(u[e],u[t]-c)}}for(let e=0;e<r;e++)s[e]=(l[e]+u[e])/2;this.y=this.smooth(s,6);let d=a();for(let e=0;e<r;e++)this.slope[e]=(this.y[(e+1)%r]-this.y[(e+r-1)%r])/(2*this.ds),d[e]=X(this.k[e]*3,-.07,.07);this.bank=e.id===`city`?a():this.smooth(d,5),this.grid=new Map;for(let e=0;e<r;e++){let t=this.key(this.x[e],this.z[e]);this.grid.has(t)||this.grid.set(t,[]),this.grid.get(t).push(e)}this.computeLine()}key(e,t){return(Math.floor(e/_v)+500)*1e3+Math.floor(t/_v)+500}wrap(e){let t=this.n;return(e%t+t)%t}smooth(e,t){let n=e.length,r=new Float32Array(n),i=Math.ceil(t*3),a=[],o=0;for(let e=-i;e<=i;e++){let n=Math.exp(-(e*e)/(2*t*t));a.push(n),o+=n}for(let t=0;t<n;t++){let s=0;for(let r=-i;r<=i;r++)s+=e[(t+r+n*4)%n]*a[r+i];r[t]=s/o}return r}near(e,t,n){let r=Math.ceil(n/_v),i=Math.floor(e/_v),a=Math.floor(t/_v),o=1/0,s=-1,c=0,l=0;for(let n=-r;n<=r;n++)for(let u=-r;u<=r;u++){let r=this.grid.get((i+n+500)*1e3+a+u+500);if(r)for(let n of r){let r=e-this.x[n],i=t-this.z[n],a=r*r+i*i;a<o&&(o=a,s=n);let u=1/((a+9)*(a+9));c+=u,l+=u*this.y[n]}}return{d:Math.sqrt(o),i:s,h:c?l/c:0}}query(e,t,n=-1,r={},i=12){let a=-1,o=1/0;if(n>=0)for(let r=-i;r<=i;r++){let i=this.wrap(n+r),s=e-this.x[i],c=t-this.z[i],l=s*s+c*c;l<o&&(o=l,a=i)}else for(let n=0;n<this.n;n++){let r=e-this.x[n],i=t-this.z[n],s=r*r+i*i;s<o&&(o=s,a=n)}let s=X(((e-this.x[a])*this.tx[a]+(t-this.z[a])*this.tz[a])/this.ds,-1,1),c=s<0?this.wrap(a-1):a,l=this.wrap(c+1),u=s<0?s+1:s,d=Z(this.x[c],this.x[l],u),f=Z(this.z[c],this.z[l],u),p=Z(this.lx[c],this.lx[l],u),m=Z(this.lz[c],this.lz[l],u),h=Math.hypot(p,m);return p/=h,m/=h,r.i=a,r.a=c,r.b=l,r.t=u,r.s=(c+u)*this.ds,r.lx=p,r.lz=m,r.d=(e-d)*p+(t-f)*m,r}computeLine(){let e=this.n,t=this.off=new Float32Array(e),n=this.hw-1.7,r=new Float32Array(e),i=new Float32Array(e),a=e=>{r[e]=this.x[e]+this.lx[e]*t[e],i[e]=this.z[e]+this.lz[e]*t[e]};for(let t=0;t<e;t++)a(t);for(let o of[16,8,4,2,1])for(let s=0;s<160;s++)for(let s=0;s<e;s++){let c=(s+e-o)%e,l=(s+o)%e,u=(s+e-2*o)%e,d=(s+2*o)%e,f=r[u]-4*r[c]+6*r[s]-4*r[l]+r[d],p=i[u]-4*i[c]+6*i[s]-4*i[l]+i[d];t[s]=X(t[s]-.14*(f*this.lx[s]+p*this.lz[s]),-n,n),a(s)}let o=this.smooth(t,2.5);for(let n=0;n<e;n++)t[n]=o[n],a(n);let s=new Float32Array(e);for(let t=0;t<e;t++){let n=(t+e-2)%e,a=(t+2)%e,o=Math.atan2(r[t]-r[n],i[t]-i[n]),c=Math.atan2(r[a]-r[t],i[a]-i[t])-o;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI),s[t]=c/(2*this.ds)}s=this.smooth(s,2),this.lineK=s,this.lineX=r,this.lineZ=i;let c=this.map.grip*9.81,l=this.vmax=new Float32Array(e);for(let t=0;t<e;t++)l[t]=Math.min(95,Math.sqrt(c*.86/Math.max(Math.abs(s[t]),1e-4)));let u=c*.72;for(let t=0;t<2;t++)for(let t=e-1;t>=0;t--){let n=(t+1)%e;l[t]=Math.min(l[t],Math.sqrt(l[n]*l[n]+2*u*this.ds))}}},yv=class{constructor(e,t){let n=e.map;this.track=e,this.map=n;let r=this.cell=7.5,i=this.m=321,a=this.c=new Float32Array(i);this.inner=256,this.outer=32,this.half=256*r/2;for(let e=0;e<=256;e++)a[32+e]=-this.half+e*r;let o=r,s=this.half;for(let e=1;e<=32;e++)o*=1.165,s+=o,a[288+e]=s,a[32-e]=-s;let c=this.h=new Float32Array(i*i),l=(this.dist=new Float32Array(i*i)).fill(999),u=n.halfWidth,d=u+10+n.blend,f=n.id===`city`?u+4:u+10;for(let t=0;t<i;t++)for(let r=0;r<i;r++){let o=a[r],s=a[t],u=n.base(e.noise,o,s);if(Math.abs(o)<1e3&&Math.abs(s)<1e3){let a=e.near(o,s,Math.max(d,80));a.i>=0&&(l[t*i+r]=a.d,u=Z(a.h-n.sink,u,ov(f,d,a.d)))}c[t*i+r]=u}this.buildStrips()}idx(e){let t=this.c;if(e>-this.half&&e<this.half)return this.outer+Math.min(this.inner-1,Math.floor((e+this.half)/this.cell));let n=0,r=this.m-2;for(e=X(e,t[0],t[r+1]-.01);n<r;){let i=n+r+1>>1;t[i]<=e?n=i:r=i-1}return n}sample(e,t,n){let r=this.c,i=this.m,a=this.idx(t),o=this.idx(n),s=X((t-r[a])/(r[a+1]-r[a]),0,1),c=X((n-r[o])/(r[o+1]-r[o]),0,1),l=e[o*i+a],u=e[o*i+a+1],d=e[(o+1)*i+a],f=e[(o+1)*i+a+1];return s+c<=1?l+(u-l)*s+(d-l)*c:f+(d-f)*(1-s)+(u-f)*(1-c)}height(e,t){return this.sample(this.h,e,t)}roadDist(e,t){return this.sample(this.dist,e,t)}buildStrips(){let e=this.track,t=e.n,n=e.hw,r=this.map.stripW;this.so=[n,n+r*.14,n+r*.45,n+r],this.sh=[new Float32Array(t*4),new Float32Array(t*4)],e.barL=Array(t).fill(null),e.barR=Array(t).fill(null),e.barOff=n+(this.map.id===`city`?1:1.7),e.bo=new Float32Array(t).fill(e.barOff),e.zone=new Uint8Array(t);for(let r=0;r<t;r++){let t=this.map,i=e=>e&&r>=e[0]&&r<=e[1];i(t.town)||t.village?.(e.x[r],e.z[r])?(e.zone[r]=1,e.bo[r]=n+5.3):(i(t.tun)||t.tunnel?.(e.x[r],e.z[r]))&&(e.zone[r]=2,e.bo[r]=n+1.35)}if(this.map.tunnel||this.map.tun){let n=new Float32Array(t);for(let r=0;r<t;r++){let t=0;for(let n=-6;n<=6;n++)e.zone[e.wrap(r+n)]&&(t=1);n[r]=1-t}let r=e.smooth(n,3);for(let n=0;n<t;n++)e.bank[n]*=e.zone[n]?0:r[n]}for(let r=0;r<2;r++){let i=r?-1:1;for(let a=0;a<t;a++){let t=e.y[a]-i*n*e.bank[a],o=t=>this.height(e.x[a]+e.lx[a]*i*t,e.z[a]+e.lz[a]*i*t),s=this.so,c=this.sh[r];c[a*4]=t,c[a*4+1]=t-.04,c[a*4+2]=Z(t,o(s[2])+this.map.sink,.5)-.1,c[a*4+3]=o(s[3])-.12;let l=t-Math.min(o(n+25),o(n+40)),u=i*e.k[a]<0,d=(this.map.sea||this.map.lake)&&e.z[a]<-200&&i*e.lz[a]<-.2&&o(n+70)<1,f=u?e.k[a]:0;(r?e.barR:e.barL)[a]=e.zone[a]?[``,`village`,`tunnel`][e.zone[a]]:this.map.barrier(f,l,d)}let a=r?e.barR:e.barL,o=a.slice();for(let n=0;n<t;n++)if(!o[n])for(let t=-8;t<=8;t++){let r=o[e.wrap(n+t)];if(r){a[n]=r;break}}}}ground(e,t,n){let r=this.track,i=Math.abs(n.d),a=this.so;if(i>a[0]+.15&&i<a[0]+6&&r.zone[n.i])return Z(r.y[n.a]-Math.sign(n.d)*a[0]*r.bank[n.a],r.y[n.b]-Math.sign(n.d)*a[0]*r.bank[n.b],n.t)+.14;if(i<=a[0])return Z(r.y[n.a]-n.d*r.bank[n.a],r.y[n.b]-n.d*r.bank[n.b],n.t);let o=this.height(e,t);if(i>=a[3])return o;let s=this.sh[n.d>0?0:1],c=i<a[1]?0:i<a[2]?1:2,l=(i-a[c])/(a[c+1]-a[c]),u=Z(s[n.a*4+c],s[n.a*4+c+1],l),d=Z(s[n.b*4+c],s[n.b*4+c+1],l);return Math.max(o,Z(u,d,n.t))}},bv=`varying vec3 vD; uniform vec3 sun,sunC,zenith,mid,horizon,glow,ground,cLit,cDark; uniform float cov,stars,disc,night,envm;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<7;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
float cl(vec2 p){ vec2 w=vec2(fbm(p*.7+3.),fbm(p*.7+9.)); return fbm(p+w*.9); }
void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); float s=max(dot(d,sun),0.);
 vec3 c=mix(horizon,mid,smoothstep(0.,.2,y)); c=mix(c,zenith,smoothstep(.1,.8,y));
 float sf=max(dot(normalize(d.xz+1e-5),normalize(sun.xz)),0.);
 c=mix(c,glow,pow(sf,3.)*exp(-y*7.)*.7); c+=glow*(pow(s,8.)*.35+pow(s,80.)*.7);
 if(stars>0.){ vec3 a=floor(d*620.); float r=h(a.xy+a.z*7.3); vec3 f=fract(d*620.)-.5; c+=stars*step(.9985,r)*smoothstep(.45,.0,length(f))*(.5+3.*h(a.yz))*smoothstep(.02,.3,y)*vec3(.8,.9,1.); }
 c+=disc*sunC*(night>.5?smoothstep(.99985,.9999,s)*5.:smoothstep(.99955,.99985,s)*55.);
 if(d.y>0.){
  vec2 p=d.xz/(d.y+.1)*1.35; float a=cl(p*.28+11.); float ci=smoothstep(.5,.95,fbm(p*vec2(.35,1.4)+a)) ; c=mix(c,mix(cLit,horizon,.3),ci*.3*smoothstep(.05,.3,y));
  float e=1.-cov; float f=cl(p); float al=smoothstep(e,e+.2,f); vec2 sd=normalize(sun.xz)*.16/(sun.y+.35);
  float sh=0.; for(int i=1;i<5;i++) sh+=max(cl(p+sd*float(i)*.6)-e,0.); sh=exp(-sh*3.6);
  vec3 cc=mix(cDark,cLit,clamp(sh*1.05,0.,1.)); cc+=glow*pow(s,6.)*(1.-al)*1.2+cLit*pow(s,40.)*.8*(1.-al*.7);
  float hz=smoothstep(.015,.16,y); c=mix(c,mix(horizon,cc,.35+.65*hz),al*hz*.94);
 } else { c=mix(horizon,ground,smoothstep(0.,-.12,d.y)); }
 if(envm>.5){ // ánh đèn phố cho phản chiếu trên thân xe ban đêm
  float az=atan(d.x,d.z)*9.; vec2 q=vec2(az,d.y*16.); float r=h(floor(q)); vec3 lc=r>.66?vec3(1.,.35,.75):r>.33?vec3(.3,.8,1.):vec3(1.,.75,.4);
  c+=lc*step(.72,h(floor(q)+7.))*smoothstep(.0,.05,d.y)*smoothstep(.55,.2,d.y)*1.5; c+=vec3(1.,.8,.55)*smoothstep(.97,1.,sin(az*2.))*smoothstep(.45,.5,d.y)*smoothstep(.62,.55,d.y)*9.; }
 gl_FragColor=vec4(max(c,0.),1.); }`;function xv(e,t,n){let r=n.sky,i=e=>new G(e),a=r.az*Math.PI/180,o=r.el*Math.PI/180,s=new W(Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),l={sun:{value:s},sunC:{value:i(r.sun)},zenith:{value:i(r.zenith)},mid:{value:i(r.mid)},horizon:{value:i(r.horizon)},glow:{value:i(r.glow)},ground:{value:i(r.ground)},cLit:{value:i(r.cloudLit)},cDark:{value:i(r.cloudDark)},cov:{value:r.cloud},stars:{value:r.stars},disc:{value:1},night:{value:+!!r.night},envm:{value:0}},u=new dd({uniforms:l,side:1,depthWrite:!1,fragmentShader:bv,vertexShader:`varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`}),d=new pi,f=new q(new hc(10,10,10),u);d.add(f);let p=t=>{let n=new em(t,{type:g,generateMipmaps:!0,minFilter:c});return new lp(.1,100,n).update(e.r,d),n},m=p(e.q.sky);l.disc.value=0,l.stars.value=0,l.envm.value=+!!r.night;let h=p(256),_=new eh(e.r),v=_.fromCubemap(h.texture);_.dispose(),h.dispose(),t.background=m.texture,t.environment=v.texture,t.environmentIntensity=n.env*.75,t.fog=new fi(n.fog.color,n.fog.density),x0.copy(s);let y=i(n.fog.sun);S0.set(y.r*1.25,y.g*1.25,y.b*1.25,n.fog.height);let b=new ip(r.sun,r.sunI);b.castShadow=!0,b.shadow.mapSize.setScalar(e.q.shadow);let x=b.shadow.camera,S=b.userData.R=e.q.shadow>1500?75:55;x.left=x.bottom=-S,x.right=x.top=S,x.near=1,x.far=420,b.shadow.bias=-4e-4,b.shadow.normalBias=.06,b.shadow.radius=2;let C=new ff(i(r.mid).lerp(i(r.horizon),.4),r.ground,r.night?.5:.95);t.add(b,b.target,C),e.mOut.uniforms.expo.value=n.exposure,e.mOut.uniforms.sunCol.value.set(r.sun);let w=new W().crossVectors(new W(0,1,0),s).normalize(),T=new W().crossVectors(s,w),E=new W;return{dir:s,sun:b,dispose(){m.dispose(),v.dispose(),u.dispose(),f.geometry.dispose(),b.shadow.map?.dispose()},update(t){let n=2*S/e.q.shadow,r=Math.round(t.dot(w)/n)*n,i=Math.round(t.dot(T)/n)*n,a=t.dot(s);b.target.position.copy(w).multiplyScalar(r).addScaledVector(T,i).addScaledVector(s,a),b.position.copy(b.target.position).addScaledVector(E.copy(s),210)}}}function Sv(e,t,n,r=4){let i=new Float32Array(e*e),a=lv(n),o=.5,s=0;for(let n=0;n<r;n++){let r=t<<n;if(r>e)break;let c=new Float32Array(r*r);for(let e=0;e<c.length;e++)c[e]=a();for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=n/e*r,s=t/e*r,l=Math.floor(a),u=Math.floor(s),d=a-l,f=s-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=(l+1)%r,m=(u+1)%r;i[t*e+n]+=o*Z(Z(c[u*r+l],c[u*r+p],d),Z(c[m*r+l],c[m*r+p],d),f)}s+=o,o*=.55}for(let e=0;e<i.length;e++)i[e]/=s;return i}function Cv(e,t,n=8){let r=new Uint8Array(e*e*4);for(let n=0;n<e*e;n++){let e=t(n);for(let t=0;t<4;t++)r[n*4+t]=X((e[t]??1)*255,0,255)}let i=new ms(r,e,e);return i.wrapS=i.wrapT=er,i.magFilter=o,i.minFilter=c,i.generateMipmaps=!0,i.anisotropy=n,i.needsUpdate=!0,i}function wv(e,t,n){return Cv(t,r=>{let i=r%t,a=r/t|0,o=(n,r)=>e[(r+t)%t*t+(n+t)%t],s=(o(i-1,a)-o(i+1,a))*n,c=(o(i,a-1)-o(i,a+1))*n,l=Math.hypot(s,c,1);return[s/l/2+.5,c/l/2+.5,1/l/2+.5]})}function Tv(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new dc(i);return a.anisotropy=8,r&&(a.colorSpace=ct),a}var Ev;function ey(e){let t=ty();for(let n of[`detail`,`asphalt`,`asphaltN`,`waterN`])t[n].anisotropy!==e&&(t[n].anisotropy=e,t[n].needsUpdate=!0)}function ty(){if(Ev)return Ev;let e=lv(5),t=Sv(512,8,1,6),n=Sv(512,64,2,3),r=Sv(512,4,3,5),i=new Float32Array(262144).map(()=>e()),a=Sv(512,6,9,6),o=Cv(512,e=>{let o=1-Math.abs(a[e]-.5)*5;return[.32+n[e]*.55+(i[e]-.5)*.35,X(.25+t[e]*.75-X(o,0,1)*.35+(n[e]-.5)*.3,0,1),.42+(n[e]-.5)*.35+(i[e]-.5)*.28+r[e]*.2,r[e]]}),s=new Float32Array(262144).map((e,t)=>n[t]*.5+i[t]*.5);return Ev={detail:o,asphalt:Cv(512,e=>[.55+(i[e]-.5)*.5+(n[e]-.5)*.3,t[e],r[e],1]),asphaltN:wv(s,512,1.1),waterN:wv(Sv(512,8,21,5),512,9),puff:Tv(128,128,e=>{let t=e.createImageData(128,128),n=Sv(128,4,77,4);for(let e=0;e<16384;e++){let r=e%128/64-1,i=(e/128|0)/64-1,a=Math.max(0,1-Math.hypot(r,i));t.data[e*4]=t.data[e*4+1]=t.data[e*4+2]=255,t.data[e*4+3]=255*X(a*1.6*(.25+n[e]*1.1)*Math.min(1,a*3),0,1)}e.putImageData(t,0,0)},!1),glow:Tv(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.25,`rgba(255,255,255,.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)},!1),crackGlass:Tv(512,512,e=>{let t=lv(8);e.clearRect(0,0,512,512);for(let[n,r,i]of[[190,250,330],[390,150,180]]){let a=[];for(let e=0;e<17;e++){let o=e/17*6.283+t()*.3,s=n,c=r,l=[[s,c]];for(let e=0;e<9;e++){let e=i/9*(.6+t()*.8);o+=(t()-.5)*.35,s+=Math.cos(o)*e,c+=Math.sin(o)*e,l.push([s,c])}a.push(l)}for(let n of a)e.strokeStyle=`rgba(255,255,255,.75)`,e.lineWidth=1+t(),e.beginPath(),n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke();for(let n=1;n<7;n++)for(let r=0;r<17;r++)if(t()<.75-n*.07){let t=a[r][n],i=a[(r+1)%17][n];e.strokeStyle=`rgba(255,255,255,${.6-n*.06})`,e.lineWidth=.8,e.beginPath(),e.moveTo(...t),e.lineTo(...i),e.stroke()}let o=e.createRadialGradient(n,r,0,n,r,38);o.addColorStop(0,`rgba(255,255,255,.75)`),o.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=o,e.fillRect(n-40,r-40,80,80)}})}}function ny(e){return Tv(256,256,(t,n)=>{let r=lv(e.length*7+e.charCodeAt(0));t.clearRect(0,0,n,n);let i=(e,n,r,i,a,o)=>{t.save(),t.translate(e,n),t.rotate(r),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(i*.5,-a,i,0),t.quadraticCurveTo(i*.5,a,0,0),t.fill(),t.restore()},a=()=>{let e=120+r()*135;return`rgb(${e|0},${e|0},${e|0})`};if(e===`leaf`)for(let e=0;e<260;e++){let e=r()*6.28,t=Math.sqrt(r())*96;i(128+Math.cos(e)*t,128+Math.sin(e)*t,r()*6.28,24+r()*14,8+r()*4,a())}if(e===`blossom`)for(let e=0;e<420;e++){let e=r()*6.28,n=Math.sqrt(r())*108,i=190+r()*65;t.fillStyle=`rgb(${i|0},${i|0},${i|0})`,t.beginPath(),t.arc(128+Math.cos(e)*n,128+Math.sin(e)*n,4+r()*6,0,7),t.fill()}if(e===`needle`)for(let e=-4;e<n+4;e+=3){let n=150+Math.sin(e*.12)*40+r()*60;for(let i=0;i<26;i++){let a=i/26*n,o=95+i/26*100+r()*50;t.strokeStyle=`rgb(${o|0},${o|0},${o|0})`,t.lineWidth=3.2-i/26*1.8,t.beginPath(),t.moveTo(e+r()*4,a),t.lineTo(e+(r()-.5)*26,a+20+r()*14),t.stroke()}}if(e===`palm`){t.strokeStyle=`#bbb`,t.lineWidth=5,t.beginPath(),t.moveTo(0,128),t.lineTo(256,128),t.stroke();for(let e=6;e<250;e+=4.2){let t=118*Math.sin(Math.min(1,(e+30)/110)*1.57)*(1-Math.max(0,(e-150)/125));for(let n of[-1,1])i(e,128,n*(1.05-e/700),t+12,5,a())}}if(e===`grass`)for(let e=0;e<46;e++){let e=20+r()*216,n=110+r()*140,i=(r()-.5)*90,a=130+r()*125;t.fillStyle=`rgb(${a|0},${a|0},${a*.92|0})`,t.beginPath(),t.moveTo(e-5,256),t.quadraticCurveTo(e,256-n*.6,e+i,256-n),t.quadraticCurveTo(e+5,256-n*.5,e+5,256),t.fill()}})}function ry(e,t=1){let n=lv(100+e),r=1024,i=2048,a=[`#474c5a`,`#5c5650`,`#222a35`,`#54474a`][e],o=[[`#ffd9a0`,`#fff0cf`,`#cfe4ff`],[`#ffc27a`,`#ffe2b0`,`#ffb066`],[`#a8d8ff`,`#e6f3ff`,`#7fb8ff`],[`#ffce94`,`#ff9ed0`,`#9fe8ff`]][e],s=e===2,c=document.createElement(`canvas`);c.width=r*t,c.height=i*t;let l=c.getContext(`2d`);l.scale(t,t),l.fillStyle=`#000`,l.fillRect(0,0,r,i);let u=Tv(r*t,i*t,e=>{e.scale(t,t),e.fillStyle=a,e.fillRect(0,0,r,i);for(let t=0;t<9e3;t++)e.fillStyle=`rgba(${n()<.5?`0,0,0`:`255,255,255`},${n()*.05})`,e.fillRect(n()*r,n()*i,3+n()*16,2+n()*10);for(let t=0;t<16;t++){let i=n();s||(e.fillStyle=`rgba(0,0,0,.38)`,e.fillRect(0,t*128,r,5),e.fillStyle=`rgba(255,255,255,.12)`,e.fillRect(0,t*128+5,r,3));for(let r=0;r<8;r++){let a=r*128+(s?3:22),c=t*128+(s?10:26),u=128-(s?6:44),d=128-(s?22:50),f=n()<(s?i*.7:.36);s||(e.fillStyle=`rgba(0,0,0,.45)`,e.fillRect(a-5,c-5,u+10,d+10),e.fillStyle=`rgba(255,255,255,.2)`,e.fillRect(a-9,c+d+5,u+18,6));let p=e.createLinearGradient(a,c,a+u,c+d);if(p.addColorStop(0,`#1a2433`),p.addColorStop(.5,`#0b111b`),p.addColorStop(1,`#141d2a`),e.fillStyle=p,e.fillRect(a,c,u,d),f){let t=o[n()*3|0],r=.35+n()*.65,i=l.createLinearGradient(0,c,0,c+d);i.addColorStop(0,t),i.addColorStop(.65,t),i.addColorStop(1,`#4a3020`),l.globalAlpha=r,l.fillStyle=i,l.fillRect(a,c,u,d),l.globalAlpha=1,l.fillStyle=`rgba(0,0,0,.6)`;let s=n();if(s<.45){let e=u*(.12+n()*.22);l.fillRect(a,c,e,d),l.fillRect(a+u-e,c,e,d)}else s<.65&&l.fillRect(a,c,u,d*(.25+n()*.4));if(n()<.5){let e=a+u*(.15+n()*.6);l.beginPath(),l.arc(e,c+d*.58,6,0,7),l.fill(),l.fillRect(e-8,c+d*.64,16,d*.36)}n()<.4&&l.fillRect(a+u*n()*.6,c+d*.72,u*.35,d*.28),e.globalAlpha=.3,e.fillStyle=t,e.fillRect(a,c,u,d),e.globalAlpha=1}for(let t of[e,l])t.fillStyle=t===l?`#000`:s?`#0a0e14`:`#2a2d34`,t.fillRect(a+u/2-2,c,4,d),t.fillRect(a,c+d*.32,u,4);s&&(e.fillStyle=`rgba(160,190,220,.12)`,e.fillRect(a,c,2,d))}}}),d=new dc(c);d.colorSpace=ct,d.anisotropy=8;for(let e of[u,d])e.wrapS=e.wrapT=er;return{map:u,emis:d}}var iy={value:0},ay=e=>new G(e),oy={city:{a:2369069,b:3158586,rock:3159103,edge:2763827,r0:.3,r1:.5,det:`b`,soft:.3},desert:{a:0xc9854f,b:0xdda871,rock:0xa8502e,edge:0xb98254,r0:.17,r1:.3,det:`b`,soft:.55,strata:1},forest:{a:6052388,b:9067046,rock:7169884,edge:7035452,r0:.24,r1:.42,det:`r`},snow:{a:0xe4eef8,b:0xf7fbff,rock:5660782,edge:0xdfe9f2,r0:.3,r1:.46,det:`b`,soft:.35},pass:{a:5069868,b:6974006,rock:6969940,edge:6904904,r0:.2,r1:.36,det:`r`},coast:{a:5929520,b:8358978,rock:0x9a8468,edge:0xb09a6c,r0:.2,r1:.36,det:`r`,beach:0xe9d5a0},lake:{a:3753759,b:5791783,rock:6118488,edge:4999224,r0:.2,r1:.38,det:`r`,beach:9077876}};function sy(e){let{scene:t,track:n,terrain:r,map:i,gfx:a}=e,s=oy[i.id],c=n.noise,l=ty(),u=ay(s.a),d=ay(s.b),f=ay(s.edge),p=s.beach&&ay(s.beach),m=ay(0xf2f6ff),h=new G,_=(e,t,n,r)=>{let a=c.fbm(e/140,t/140,4)+.5;h.copy(u).lerp(d,X(a,0,1));let o=.86+.3*(c.get(e/23,t/23)*.5+.5);return h.multiplyScalar(o),p&&h.lerp(p,1-ov(2.2,6.5,n+c.get(e/18,t/18)*1.2)),i.lake&&n>90&&h.lerp(ay(6974044),ov(110,330,n)*.7),(i.id===`forest`||i.id===`pass`||i.lake)&&n>330&&h.lerp(m,ov(330,420,n+c.get(e/90,t/90)*60)),i.water!==void 0&&!i.ice&&!i.sea&&!i.lake&&n<i.water+1.5&&h.multiplyScalar(.6),h},v=s.det===`r`?`r`:`b`,y=new J({vertexColors:!0,roughness:i.id===`city`?.55:.95,metalness:0});y.customProgramCacheKey=()=>`terrain-`+i.id,y.onBeforeCompile=e=>{e.uniforms.det={value:l.detail},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz; vWN=normal;`);let t=ay(s.rock);e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vW; varying vec3 vWN; uniform sampler2D det; float gH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 wn=normalize(vWN); vec4 d1=texture2D(det,vW.xz*.21), d2=texture2D(det,vW.xz*.027), d3=texture2D(det,vW.zx*.0061);
        float g=d1.${v}*.62+d2.${v}*.38; vec3 col=diffuseColor.rgb*mix(${(1-(s.soft??1)*.62).toFixed(2)},${(1+(s.soft??1)*.5).toFixed(2)},g)*(.8+.4*d3.a);
        vec3 w=abs(wn); w=pow(w,vec3(4.)); w/=w.x+w.y+w.z;
        float k=smoothstep(${s.r0.toFixed(2)},${s.r1.toFixed(2)},1.-wn.y+(d2.g-.5)*.22+(d1.g-.5)*.08); float hr=0.; vec3 rc=vec3(0.);
        if(k>.004){ float fr=smoothstep(250.,1100.,length(vViewPosition)), r=.55, r2=0.; vec2 X=vW.zy, Y=vW.xy;
        if(fr<.99){ r=mix(texture2D(det,X*vec2(.05,.08)).g*w.x+texture2D(det,Y*vec2(.05,.08)).g*w.z+d2.g*w.y,.55,fr*.85); r2=texture2D(det,X*vec2(.012,.019)).g*w.x+texture2D(det,Y*vec2(.012,.019)).g*w.z+d3.g*w.y; }
        if(fr>.01) r2=mix(r2,texture2D(det,X*vec2(.0019,.0011)).g*w.x+texture2D(det,Y*vec2(.0019,.0011)).g*w.z+d3.a*w.y+(texture2D(det,(vW.xz+vW.y*.6)*.0047).g-.5)*.8,fr);
        rc=vec3(${t.r.toFixed(3)},${t.g.toFixed(3)},${t.b.toFixed(3)})*(.35+r*.8+r2*.6);
        ${s.strata?`float b=vW.y+d3.a*9.+d2.a*2.; rc*=.72+.38*sin(b*.42)*sin(b*.13+1.)+.22*step(.5,fract(b*.09)); rc=mix(rc,rc*vec3(1.25,1.05,.85),fract(b*.031));`:``} hr=r*.22+r2*.3; }
        diffuseColor.rgb=mix(col,rc,k); gH=mix(g*.05,hr,k); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { float fade=1.-smoothstep(40.,260.,length(vViewPosition)); if(fade>0.){ vec3 dpx=dFdx(-vViewPosition), dpy=dFdy(-vViewPosition); vec3 r1=cross(dpy,normal), r2=cross(normal,dpx); float dt=dot(dpx,r1); vec3 gr=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gr*1.6*fade); } }`)},e.groundMat=y,e.colorAt=_;let b=r.m,x=r.c,S=r.h,C=new Float32Array(b*b*3);for(let e=0;e<b;e++)for(let t=0;t<b;t++){let n=Math.max(t-1,0),r=Math.min(t+1,b-1),i=Math.max(e-1,0),a=Math.min(e+1,b-1),o=(S[e*b+n]-S[e*b+r])/(x[r]-x[n]),s=(S[i*b+t]-S[a*b+t])/(x[a]-x[i]),c=Math.hypot(o,1,s),l=(e*b+t)*3;C[l]=o/c,C[l+1]=1/c,C[l+2]=s/c}let w=[];for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=e*33+t,r=n+1,i=n+32+1,a=i+1;w.push(n,i,r,r,i,a)}let T=new ba(new Uint16Array(w),1);for(let e=0;e<b-1;e+=32)for(let n=0;n<b-1;n+=32){let r=new Float32Array(3267),a=new Float32Array(3267),o=new Float32Array(3267),s=0,c=-1e9;for(let t=0;t<=32;t++)for(let i=0;i<=32;i++,s+=3){let l=n+i,u=e+t,d=u*b+l,f=x[l],p=x[u],m=S[d];c=Math.max(c,m),r[s]=f,r[s+1]=m,r[s+2]=p,a[s]=C[d*3],a[s+1]=C[d*3+1],a[s+2]=C[d*3+2];let h=_(f,p,m);o[s]=h.r,o[s+1]=h.g,o[s+2]=h.b}if((i.sea||i.lake)&&c<-12)continue;let l=new lo;l.setAttribute(`position`,new ba(r,3)),l.setAttribute(`normal`,new ba(a,3)),l.setAttribute(`color`,new ba(o,3)),l.setIndex(T);let u=new q(l,y);u.receiveShadow=!0,u.matrixAutoUpdate=!1,t.add(u)}let E=n.n,O=n.hw,k=[];for(let e=0;e<E;e++)n.zone[e]===2&&k.push(e);let A=function(e,t,n,r,i,a){let o=!!e.wet&&e.id!==`city`,s=+e.wet||0,c=e.lake||e.id===`forest`||e.id===`pass`,l=!!e.wet,u=e.id===`city`,d=e.surface===`snow`,f=e.id===`desert`,p=e.id===`coast`||e.id===`pass`||f,m=new J({roughness:.88,metalness:0,normalMap:n.asphaltN,normalScale:new U(.5,.5)});return m.customProgramCacheKey=()=>`road-`+e.id+a,n.asphaltN.repeat.set(1,1),m.onBeforeCompile=a=>{a.uniforms.asp={value:n.asphalt},a.uniforms.det={value:n.detail},l&&Object.assign(a.uniforms,w0),a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aL; varying vec2 vR; varying vec2 vL; varying vec2 vWx; varying float vWy;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vR=uv; vL=aL; vWx=position.xz; vWy=position.y; vNormalMapUv=uv*.33;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vR; varying vec2 vL; varying vec2 vWx; varying float vWy; uniform sampler2D asp; uniform sampler2D det; float rRough; vec3 rEm; float rWet=0.; float rTun=0.;
      ${l?T0(i[0],i[1]):``}
      float ln(float x,float c,float w){ float f=fwidth(x)*1.2; return smoothstep(w+f,w-f,abs(x-c)); }`).replace(`#include <color_fragment>`,`
      { float u=vR.x,v=vR.y; vec4 a1=texture2D(asp,vR*.31),a2=texture2D(asp,vR*vec2(.047,.019)),d2=texture2D(det,vWx*.04); rEm=vec3(0.);
        float g=a1.r*.75+.25*a2.g; vec3 col=vec3(.105,.105,.112)*(.45+g*1.1)*(.75+.5*a2.b); rRough=.93-.12*a2.g;
        float crk=smoothstep(.012,.0,abs(a2.g-.5))*smoothstep(.45,.6,a2.b); col*=1.-.2*crk;
        float seam=ln(u,0.,.03)*.25; col*=1.-seam;
        ${d?`float tr=exp(-pow((abs(u-vL.x)-.85)/.62,2.)); vec3 sn=vec3(.80,.86,.93)*(.8+.28*d2.b); float cov=clamp(.86+.35*(d2.a-.5)-tr*(.72+.6*a2.b),0.,1.); cov=max(cov,smoothstep(${(t-1.4).toFixed(1)},${(t-.2).toFixed(1)},abs(u)+d2.a*.8)); col=mix(col*1.1+vec3(.05,.06,.075),sn,cov); rRough=mix(.38,.9,cov);`:`float rub=exp(-pow((u-vL.x)/1.5,2.)); col*=1.-.34*rub*(.6+.6*a2.b); rRough-=.1*rub;
        float wear=smoothstep(.2,.55,a1.r*.5+a2.g*.7);
        float e=ln(abs(u),${(t-.75).toFixed(2)},.075); float c=${p?`max(ln(u,-.14,.055),ln(u,.14,.055))`:`ln(u,0.,.07)*step(fract(v/11.),.42)`};
        col=mix(col,vec3(.72,.72,.68),e*wear*.88); col=mix(col,${p?`vec3(.72,.44,.06)`:`vec3(.72,.72,.68)`},c*wear*.85);
        if(false){ float kb=smoothstep(${(t-.62).toFixed(2)},${(t-.56).toFixed(2)},abs(u)); float st=step(.5,fract(v/3.)); col=mix(col,mix(vec3(.62,.03,.03),vec3(.7),st)*(.7+.4*g),kb*smoothstep(.05,.5,abs(vL.y))); }`}
        ${f?`float sd=smoothstep(${(t-3.4).toFixed(1)},${(t+.3).toFixed(1)},abs(u)+(d2.a-.5)*5.+(a1.r-.5)); col=mix(col,vec3(.52,.27,.13)*(.75+.5*d2.b),sd*.9); rRough=mix(rRough,1.,sd);`:``}
        ${e.id===`forest`?`float lf=smoothstep(.62,.72,texture2D(det,vWx*.5).r+smoothstep(2.5,${t.toFixed(1)},abs(u))*.22-.12); col=mix(col,vec3(.42,.17,.04)*(.6+.8*a1.r),lf*.75);`:``}
        ${u?`float pd=smoothstep(.46,.62,a2.b*.6+a2.g*.5+.03); rRough=mix(.42,.07,pd); col*=mix(.75,.42,pd);
          float sL=mod(v,30.)-15.; vec3 lamp=vec3(1.,.7,.42); float pool=exp(-(sL*sL)/62.-pow((abs(u)-5.)/4.4,2.)); rEm+=lamp*col*pool*2.3;
          float cell=floor(v/42.); float hh=fract(sin(cell*91.7)*437.5); vec3 nc=hh>.66?vec3(1.,.1,.55):hh>.33?vec3(.1,.7,1.):vec3(.65,.2,1.); float sd=hh>.5?1.:-1.;
          rEm+=nc*pow(max(0.,1.-abs(u*sd-${t.toFixed(1)})/9.),2.)*exp(-pow((fract(v/42.)-.5)*5.,2.))*(.05+.35*pd)*(.5+g);`:``}
        ${o?`rTun=smoothstep(${(r[0]-6).toFixed(1)},${(r[0]+10).toFixed(1)},v)*smoothstep(${(r[1]+6).toFixed(1)},${(r[1]-10).toFixed(1)},v);
          float ptc=step(.62,texture2D(asp,floor(vec2(u*.25+9.,v*.07))*.173).g)*.16; col*=1.-ptc;
          float pd=smoothstep(${(.47+(1-s)*.075).toFixed(3)},${(.545+(1-s)*.075).toFixed(3)},a2.b*.52+a2.g*.36+d2.a*.17+smoothstep(${(t-2.6).toFixed(1)},${t.toFixed(1)},abs(u))*.05-.02); pd*=1.-rTun*.8;
          ${d?`cov*=1.-rTun; col=mix(col,vec3(.075,.075,.08)*(.5+g),rTun); rRough=mix(rRough,.7,rTun); pd=max(pd,(1.-cov)*.75*(1.-rTun)); pd*=1.-cov*.85;`:f?`pd*=1.-sd;`:``} rWet=mix(${(.13*s).toFixed(3)}+${(.2*s).toFixed(3)}*a2.g,1.,pd)*(1.-rTun*.55)${d?`*(1.-cov*.9)`:f?`*(1.-sd)`:``}; col*=mix(${(1-.2*s).toFixed(2)},.4,pd); rRough=mix(${d?`rRough`:`${(.86-.4*s).toFixed(2)}-.12*a2.g`},.05,pd);
          float cm=smoothstep(.6,.72,d2.b*.5+a2.b*.55)*smoothstep(${(t-1.6).toFixed(1)},${t.toFixed(1)},abs(u)); ${c?`col=mix(col,vec3(.05,.045,.03),cm*.7);`:``}`:u?`rWet=mix(.35,1.,smoothstep(.46,.62,a2.b*.6+a2.g*.5+.03));`:``}
        diffuseColor.rgb=col; }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(rRough,.05,1.);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=rEm;`),a.fragmentShader=a.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
 ${l?`normal=normalize(mix(normal,nonPerturbedNormal,mix(.55,.93,rWet)));`:``}`),l&&(a.fragmentShader=a.fragmentShader.replace(`#include <opaque_fragment>`,`{ vec3 wp=vec3(vWx.x,vWy,vWx.y), V=normalize(wp-cameraPosition), Nw=normalize((vec4(normal,0.)*viewMatrix).xyz); float nv=clamp(dot(-V,Nw),0.,1.); float F=(.05+.95*pow(1.-nv,4.2))*rWet;
      ${o?`float lz=mod(vR.y,12.)-6.; outgoingLight*=1.-.88*rTun; outgoingLight+=diffuseColor.rgb*vec3(1.,.93,.8)*rTun*(.75+1.9*exp(-lz*lz/11.)*exp(-pow((abs(vR.x)-1.8)/3.2,2.)));`:``}
      float dc=length(wp-cameraPosition); if(F>.03&&dc<${i[2]}.){ float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); vec4 h=ssTrace(wp+Nw*.03,reflect(V,Nw),j*.4); outgoingLight=mix(outgoingLight,h.rgb,F*h.a*smoothstep(${i[2]}.,${(i[2]*.65).toFixed(0)}.,dc)); } }
#include <opaque_fragment>`))},m}(i,O,l,e.tun=k.length?[k[0]*n.ds,k[k.length-1]*n.ds]:[-99,-98],a.q.ssr,a.qName);for(let e=0;e<E;e+=60){let i=Math.min(60,E-e),a=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],o=[],s=[],c=[],l=[],u=[];for(let t=0;t<=i;t++){let r=(e+t)%E,i=(e+t)*n.ds;for(let e of a){let t=-e*O;o.push(n.x[r]+n.lx[r]*t,n.y[r]-t*n.bank[r],n.z[r]+n.lz[r]*t),s.push(t,i);let a=n.slope[r],u=n.bank[r],d=-n.tx[r]*a+n.lx[r]*u,f=-n.tz[r]*a+n.lz[r]*u,p=Math.hypot(d,1,f);c.push(d/p,1/p,f/p);let m=Math.abs(n.k[r])>1/95?Math.sign(n.k[r]):0;l.push(n.off[r],m)}}let d=a.length;for(let e=0;e<i;e++)for(let t=0;t<d-1;t++){let n=e*d+t;u.push(n,n+1,n+d,n+1,n+d+1,n+d)}let p=new lo;p.setAttribute(`position`,new K(o,3)),p.setAttribute(`normal`,new K(c,3)),p.setAttribute(`uv`,new K(s,2)),p.setAttribute(`aL`,new K(l,2)),p.setIndex(u);let m=new q(p,A);m.receiveShadow=!0,t.add(m);for(let a=0;a<2;a++){let o=a?-1:1,s=[],c=[],l=[],u=r.sh[a];for(let t=0;t<=i;t++){let i=(e+t)%E;for(let e=0;e<4;e++){let t=r.so[e]*o,a=n.x[i]+n.lx[i]*t,l=n.z[i]+n.lz[i]*t,d=u[i*4+e];s.push(a,d,l);let p=_(a,l,d);e<3&&p.lerp(f,[.95,.8,.25][e]),c.push(p.r,p.g,p.b)}}for(let e=0;e<i;e++)for(let t=0;t<3;t++){let n=e*4+t;a?l.push(n,n+1,n+4,n+1,n+5,n+4):l.push(n,n+4,n+1,n+1,n+4,n+5)}let d=new lo;d.setAttribute(`position`,new K(s,3)),d.setAttribute(`color`,new K(c,3)),d.setIndex(l),d.computeVertexNormals();let p=new q(d,y);p.receiveShadow=!0,t.add(p)}}(function(e,t){let{scene:n,track:r,terrain:i,map:a}=e,o=(e,t,r=!0)=>{if(!e)return;let i=new q(e,t);return i.castShadow=r,i.receiveShadow=!0,n.add(i),i},s=e=>new J(e),c=(e,t,a,o)=>{let s=[];for(let t=0;t<2;t++)for(let n=0;n<r.n;n+=o)(t?r.barR:r.barL)[n]===e&&s.push([t,n]);if(!s.length)return;let c=new Cs(t,a,s.length),l=new tr;s.forEach(([e,t],n)=>{let a=(r.barOff+.12)*(e?-1:1);l.makeRotationY(Math.atan2(r.tx[t],r.tz[t])),l.setPosition(r.x[t]+r.lx[t]*a,ly(i,e,t),r.z[t]+r.lz[t]*a),c.setMatrixAt(n,l)}),c.castShadow=!0,n.add(c)};if(a.id===`city`){let t=Tv(512,128,e=>{e.fillStyle=`#6a6d76`,e.fillRect(0,0,512,128);let t=lv(3);for(let n=0;n<1500;n++)e.fillStyle=`rgba(${t()<.5?`0,0,0`:`255,255,255`},.07)`,e.fillRect(t()*512,t()*128,6*t(),9*t());e.fillStyle=`rgba(0,0,0,.55)`,e.fillRect(0,0,4,128),e.fillStyle=`#c9345f`;for(let t=0;t<4;t++)e.beginPath(),e.moveTo(180+t*40,50),e.lineTo(200+t*40,50),e.lineTo(216+t*40,68),e.lineTo(200+t*40,86),e.lineTo(180+t*40,86),e.lineTo(196+t*40,68),e.fill()});t.wrapS=er,t.repeat.set(1/6,.75),o(cy(e,`concrete`,[[0,0],[.06,.2],[.24,.42],[.3,.95],[.52,.95],[.6,0]]),s({map:t,roughness:.7}));let n=s({color:0,emissive:0xffffff,emissiveIntensity:1});n.customProgramCacheKey=()=>`led`,n.onBeforeCompile=e=>{e.uniforms.uT=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vS;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vS=uv.x;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vS; uniform float uT;`).replace(`#include <emissivemap_fragment>`,`float q=.5+.5*sin(vS*.012); totalEmissiveRadiance=mix(vec3(1.,.08,.5),vec3(.05,.65,1.),smoothstep(.3,.7,q))*(1.6+1.6*smoothstep(.8,1.,sin(vS*.12-uT*5.)));`)},o(cy(e,`concrete`,[[.27,.96],[.3,1.03],[.5,1.03],[.53,.96]]),n,!1)}let l=s({color:0xb4bcc4,metalness:.85,roughness:.38,side:2});o(cy(e,`rail`,[[.06,.42],[-.02,.5],[.05,.58],[.05,.62],[-.02,.7],[.06,.78]]),l),c(`rail`,new hc(.12,1.1,.16).translate(.06,.25,0),s({color:9080982,metalness:.6,roughness:.5}),1);let u=s({color:5979430,roughness:.9,side:2});for(let t of[.35,.75])o(cy(e,`wood`,[[0,t-.09],[-.06,t-.06],[-.06,t+.06],[0,t+.09],[.08,t+.05],[.08,t-.06]]),u);c(`wood`,new vc(.11,.13,1.35,7).translate(0,.4,0),u,1);let d=Tv(256,256,e=>{let t=lv(12);e.fillStyle=`#8d7f6c`,e.fillRect(0,0,256,256);for(let n=0;n<8;n++)for(let r=-1;r<6;r++){let i=150+t()*70;e.fillStyle=`rgb(${i|0},${i*.93|0},${i*.8|0})`,e.beginPath(),e.roundRect(r*48+n%2*24+2,n*32+2,44-t()*4,28-t()*3,6),e.fill()}});d.wrapS=d.wrapT=er,d.repeat.set(.4,.5),o(cy(e,`stone`,[[0,-.3],[0,.72],[.45,.76],[.5,-.8]]),s({map:d,roughness:.95})),o(cy(e,`snowbank`,[[-.5,-.1],[-.15,.4],[.2,.85],[.8,1],[1.5,.7],[2.6,-.3]],{noise:.28}),s({color:0xeaf2fb,roughness:.9}))})(e,l),e.line=uy(e),i.water!==void 0&&function(e,t){let{scene:n,map:r,terrain:i}=e,a=r.sea||r.lake?1300:1e3,s=new Float32Array(262144);for(let e=0;e<512;e++)for(let t=0;t<512;t++)s[e*512+t]=r.water-i.height(((t+.5)/512-.5)*2*a,((e+.5)/512-.5)*2*a);let c=new Uint16Array(262144);for(let e=0;e<s.length;e++)c[e]=Sp.toHalfFloat(X(s[e],-50,50));let l=new ms(c,512,512,D,g);l.magFilter=l.minFilter=o,l.needsUpdate=!0;let u=ay(r.waterColor[0]),d=ay(r.waterColor[1]),f=new J({color:0xffffff,roughness:r.ice?.16:.07,metalness:0,normalMap:t.waterN,transparent:!0});if(f.customProgramCacheKey=()=>`water-`+r.id+e.gfx.qName,f.onBeforeCompile=n=>{Object.assign(n.uniforms,{uT:iy,dep:{value:l},det:{value:t.detail},...r.wet&&!r.ice?w0:{},deep:{value:u},sh:{value:d}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP; uniform float uT; uniform sampler2D dep; uniform sampler2D det; uniform vec3 deep,sh; ${r.wet&&!r.ice?T0(Math.min(14,e.gfx.q.ssr[0]),1.75):``}`).replace(`#include <color_fragment>`,`vec2 du=vP/${(2*a).toFixed(1)}+.5; float dd=(du.x<0.||du.y<0.||du.x>1.||du.y>1.)?22.:texture2D(dep,du).r; float far=length(vViewPosition);
        ${r.ice?`vec4 q=texture2D(det,vP*.02), q2=texture2D(det,vP*.11); float ck=smoothstep(.03,.0,abs(q.g-.52))+.5*smoothstep(.02,.0,abs(q2.g-.5)); diffuseColor.rgb=mix(mix(deep,sh,q.a),vec3(.92,.96,1.),clamp(ck*.5+smoothstep(.5,.75,q.a*.7+q2.b*.3),0.,1.)); diffuseColor.a=1.;`:`float k=1.-exp(-max(dd,0.)*${r.sea?`.2`:`.45`}); diffuseColor.rgb=mix(sh,deep,k);
        float w=texture2D(det,vP*.035+uT*.012).a+texture2D(det,vP*.08-uT*.02).b*.5; ${r.sea?`float f=smoothstep(1.1,.0,dd-.55-.5*sin(uT*.7+vP.x*.03+w*3.))*smoothstep(.55,.95,w+smoothstep(.8,.0,dd)*.5); float wc=smoothstep(1.08,1.2,w+texture2D(det,vP*.006+uT*.003).a*.4)*.6*smoothstep(900.,100.,far); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),clamp(f+wc,0.,1.));`:`float f=0.;`}
        diffuseColor.a=clamp(smoothstep(-.05,.5,dd)*(.55+k*.6)+f,0.,1.);`}`).replace(`#include <normal_fragment_maps>`,r.ice?`normal=normalize(vNormal);`:`{ vec3 a=texture2D(normalMap,vP*.045+vec2(uT*.02,uT*.013)).xyz*2.-1., b=texture2D(normalMap,vP*.011-vec2(uT*.006,-uT*.009)).xyz*2.-1., c=texture2D(normalMap,vP*.16+vec2(-uT*.05,uT*.04)).xyz*2.-1.;
        vec3 nn=normalize(vec3((a.xy*.5+b.xy*.7+c.xy*.3*smoothstep(160.,20.,far))*mix(${r.lake?`.2`:r.sea?`.36`:`.24`},.12,smoothstep(100.,1800.,far)),1.)); normal=normalize((viewMatrix*vec4(nn.x,nn.z,nn.y,0.)).xyz); }`)},r.wet&&!r.ice){let e=f.onBeforeCompile;f.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`{ vec3 wp=vec3(vP.x,${r.water.toFixed(1)},vP.y), V=normalize(wp-cameraPosition), Nw=normalize((vec4(normal,0.)*viewMatrix).xyz); Nw=normalize(mix(Nw,vec3(0.,1.,0.),.72)); float F=.03+.97*pow(1.-clamp(dot(-V,Nw),0.,1.),5.); if(far<1600.){ vec4 h=ssTrace(wp,reflect(V,Nw),.5); outgoingLight=mix(outgoingLight,h.rgb*.92,F*h.a*(1.-clamp(f,0.,1.))*smoothstep(1600.,900.,far)); } }
#include <opaque_fragment>`)}}let p=new Tu(14e3,14e3,40,40);p.rotateX(-Math.PI/2);let m=new q(p,f);m.position.y=r.water,m.receiveShadow=!!r.ice,n.add(m),e.waterMesh=m}(e,l)}function cy(e,t,n,{step:r=1,color:i,noise:a=0}={}){let{track:o,terrain:s}=e,c=[],l=[],u=[],d=n.length;for(let e=0;e<2;e++){let i=e?o.barR:o.barL,f=e?-1:1,p=-1;for(let m=0;m<=o.n;m+=r){let r=m%o.n;if(i[r]!==t){p=-1;continue}let h=ly(s,e,r),g=c.length/3,_=0;if(n.forEach(([t,i],s)=>{let u=a?o.noise.get(m*.35,e*9+s*3)*a*+(i>.05):0,d=(o.barOff+t)*f;c.push(o.x[r]+o.lx[r]*d,h+i+u,o.z[r]+o.lz[r]*d),s&&(_+=Math.hypot(t-n[s-1][0],i-n[s-1][1])),l.push(m*o.ds,_)}),p>=0)for(let t=0;t<d-1;t++){let n=p+t,r=g+t;e?u.push(n,r,n+1,n+1,r,r+1):u.push(n,n+1,r,n+1,r+1,r)}p=g}}if(!u.length)return null;let f=new lo;return f.setAttribute(`position`,new K(c,3)),f.setAttribute(`uv`,new K(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function ly(e,t,n){let r=e.so,i=e.sh[t],a=e.track.barOff,o=a<r[1]?0:a<r[2]?1:2;return Z(i[n*4+o],i[n*4+o+1],(a-r[o])/(r[o+1]-r[o]))}function uy({scene:e,track:t}){let n=t.n,r=[],i=[],a=[],o=[];for(let e=0;e<=n;e++){let s=e%n;for(let n of[-1,1]){let o=t.off[s]-n*.75;r.push(t.x[s]+t.lx[s]*o,t.y[s]-o*t.bank[s]+.035,t.z[s]+t.lz[s]*o),i.push(n,e*t.ds),a.push(t.vmax[s])}if(e<n){let t=e*2;o.push(t,t+1,t+2,t+1,t+3,t+2)}}let s=new lo;s.setAttribute(`position`,new K(r,3)),s.setAttribute(`uv`,new K(i,2)),s.setAttribute(`aV`,new K(a,1)),s.setIndex(o);let c=new q(s,new dd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{sp:{value:0},s0:{value:0},L:{value:t.length},gain:{value:1}},vertexShader:`attribute float aV; varying vec2 vU; varying float vV; void main(){ vU=uv; vV=aV; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; varying float vV; uniform float sp,s0,L,gain; void main(){ float d=mod(vU.y-s0+L,L); if(d>170.||d<5.) discard; float f=fract(vU.y/3.2+abs(vU.x)*.42); float a=smoothstep(.0,.08,f)*smoothstep(.5,.42,f)*smoothstep(1.,.86,abs(vU.x));
      float need=sqrt(vV*vV+2.*8.*d); float r=sp/need; vec3 c=mix(vec3(.05,.9,.35),vec3(1.,.75,.05),smoothstep(.86,.95,r)); c=mix(c,vec3(1.,.06,.04),smoothstep(.96,1.04,r));
      gl_FragColor=vec4(c*gain,a*.72*smoothstep(170.,120.,d)*smoothstep(5.,12.,d)); }`}));return c.frustumCulled=!1,c.renderOrder=2,e.add(c),c}function dy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ba(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var py=e=>new J(e);function my(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=r()*t,o=r()*n,s=10+r()*70,c=20+r()*150,l=e.createLinearGradient(0,o,0,o+c);l.addColorStop(0,`rgba(30,24,18,${a*r()})`),l.addColorStop(1,`rgba(30,24,18,0)`),e.fillStyle=l,e.fillRect(i,o,s,c)}}var hy={lake:{walls:[[`#b4806a`,`#2f3a30`],[`#d2b67c`,`#3a4a3a`],[`#d0a68e`,`#4a352c`],[`#d9cdb0`,`#2c4438`],[`#a09684`,`#3a2c22`,`stone`]],names:[`CAFFÈ`,`GELATO`,`TRATTORIA`,`PANETTERIA`,`FIORI`,`VINO`,`ALBERGO`,`LIBRI`]},riviera:{walls:[[`#efe6d4`,`#2a6a9c`],[`#f1d9b8`,`#3a7a7a`],[`#e9b79a`,`#2f5f86`],[`#f4efe4`,`#3f8a94`],[`#e8cf8c`,`#35606a`]],names:[`GELATO`,`CAFÉ`,`MARISCOS`,`HOTEL`,`SURF`,`PIZZA`,`FLORES`,`BAR`],shop:[`#2a6a86`,`#c8604a`,`#3f7f6a`,`#b8862e`]},timber:{walls:[[`#e2d3b2`,`#6a2c1e`,`timber`],[`#d9c39a`,`#3a4a30`,`timber`],[`#c9b08c`,`#5a2a1c`,`timber`],[`#a09684`,`#4a3020`,`stone`],[`#d8b890`,`#33452f`,`timber`]],names:[`BAKERY`,`TAVERN`,`BOOKS`,`CIDER`,`INN`,`COFFEE`,`ANTIQUES`,`GROCER`],roof:[.62,.52,.5]},chalet:{walls:[[`#7a5232`,`#2f4a3a`,`plank`],[`#8f6540`,`#7a2a22`,`plank`],[`#e8e2d4`,`#5a3a22`,`timber`],[`#6a4629`,`#33506a`,`plank`],[`#9a968e`,`#4a3424`,`stone`]],names:[`SKI`,`CAFÉ`,`FONDUE`,`HOTEL`,`BÄCKEREI`,`SPA`,`BAR`,`SPORT`],snow:!0},onsen:{walls:[[`#4a3324`,`#d8c49a`,`plank`],[`#e4d8c0`,`#3a2418`,`timber`],[`#5c3e2a`,`#cdb888`,`plank`],[`#d9cbb0`,`#2a1c14`,`timber`],[`#3c2a20`,`#c8b080`,`plank`]],names:[`RAMEN`,`ONSEN`,`SAKE`,`MOCHI`,`TEA`,`UDON`,`SOBA`,`INN`],shop:[`#7a1f1a`,`#2a2420`,`#28344a`,`#4a2a1a`],roof:[.36,.42,.52]},adobe:{walls:[[`#c98a5c`,`#3f6a6a`],[`#d9a878`,`#6a3420`],[`#b87048`,`#2f5a5a`],[`#e0bc92`,`#7a4a2a`],[`#a86844`,`#3a5a4a`]],names:[`SALOON`,`MOTEL`,`DINER`,`GAS`,`TACOS`,`TRADING`,`GARAGE`,`CAFÉ`],shop:[`#7a3420`,`#2f5a5a`,`#8a5a24`,`#4a2c1c`],flat:!0}},gy=()=>Tv(512,512,e=>{let t=lv(4);e.fillStyle=`#4e473e`,e.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let r=-1;r<9;r++){let i=118+t()*62;e.fillStyle=`rgb(${i|0},${i*.93|0},${i*.84|0})`,e.beginPath(),e.roundRect(r*64+n%2*32+1.5,n*32+1.5,61,29,3),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(0,0,0,${t()*.13})`,e.fillRect(t()*512,t()*512,t()*26,t()*18)}),_y=()=>Tv(256,256,e=>{let t=lv(6);for(let n=0;n<8;n++)for(let r=0;r<16;r++){let i=.72+t()*.4,a=e.createLinearGradient(r*16,0,r*16+16,0);a.addColorStop(0,`rgb(${92*i|0},${40*i|0},${24*i|0})`),a.addColorStop(.5,`rgb(${196*i|0},${92*i|0},${56*i|0})`),a.addColorStop(1,`rgb(${84*i|0},${36*i|0},${22*i|0})`),e.fillStyle=a,e.fillRect(r*16,n*32,16,32),e.fillStyle=`rgba(0,0,0,.35)`,e.fillRect(r*16,n*32+28,16,4)}}),vy=(e,t,n)=>(e.wrapS=e.wrapT=er,t&&e.repeat.set(t,n),e);function yy(e,t,n,r,i,a=1,o=(t,n)=>e.y[t]){let s=[],c=[],l=[],u=i.length;for(let l=t;l<=n;l++){let t=e.wrap(l),n=0;i.forEach(([u,d],f)=>{f&&(n+=Math.hypot(u-i[f-1][0],d-i[f-1][1]));let p=e.x[t]+e.lx[t]*u*r,m=e.z[t]+e.lz[t]*u*r;s.push(p,o(t,u)+d,m),c.push(l*e.ds*a,n*a)})}for(let e=0;e<n-t;e++)for(let t=0;t<u-1;t++){let n=e*u+t,i=n+u;r>0?l.push(n,i,n+1,n+1,i,i+1):l.push(n,n+1,i,n+1,i+1,i)}let d=new lo;return d.setAttribute(`position`,new K(s,3)),d.setAttribute(`uv`,new K(c,2)),d.setIndex(l),d.computeVertexNormals(),d}var by=(e,t)=>{let n=-1,r=-1;for(let r=0;r<e.n;r++)e.zone[r]===t&&e.zone[e.wrap(r-1)]!==t&&(n=r);for(r=n;e.zone[e.wrap(r+1)]===t;)r++;return[n,r]},xy=W,Sy=tr,Cy=class{constructor(){this.g=new Map,this.S=16}k(e,t){return(e+2e3)*5e3+t+2e3}add(e){let t=this.S,n=e.r??Math.hypot(e.hx,e.hz);for(let r=Math.floor((e.x-n)/t);r<=Math.floor((e.x+n)/t);r++)for(let i=Math.floor((e.z-n)/t);i<=Math.floor((e.z+n)/t);i++){let t=this.k(r,i);(this.g.get(t)??this.g.set(t,[]).get(t)).push(e)}return e}near(e,t,n){let r=this.S,i=Math.floor(e/r),a=Math.floor(t/r);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=this.g.get(this.k(i+e,a+t));if(r)for(let e of r)n(e)}}},wy=class{constructor(){this.s={}}slot(e){return this.s[e]??={p:[],n:[],u:[],c:[],i:[]}}quad(e,t,n,r,i,a=[1,1,1],o=[0,0,1,0,1,1,0,1]){let s=this.slot(e),c=s.p.length/3,l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=Math.hypot(...d)||1;s.p.push(...t,...n,...r,...i);for(let e=0;e<4;e++)s.n.push(d[0]/f,d[1]/f,d[2]/f),s.c.push(...a);s.u.push(...o),s.i.push(c,c+1,c+2,c,c+2,c+3)}box(e,t,n,r,i,a,o,s=0,c,l,u=e){let d=Math.cos(s),f=Math.sin(s),p=(e,i,a)=>[t+e*d+a*f,n+i,r-e*f+a*d],m=i/2,h=o/2,g=e=>l?[l[2],l[3],l[2]+e/l[0],l[3],l[2]+e/l[0],l[3]+a/l[1],l[2],l[3]+a/l[1]]:void 0;this.quad(e,p(-m,0,h),p(m,0,h),p(m,a,h),p(-m,a,h),c,g(i)),this.quad(e,p(m,0,-h),p(-m,0,-h),p(-m,a,-h),p(m,a,-h),c,g(i)),this.quad(e,p(m,0,h),p(m,0,-h),p(m,a,-h),p(m,a,h),c,g(o)),this.quad(e,p(-m,0,-h),p(-m,0,h),p(-m,a,h),p(-m,a,-h),c,g(o)),this.quad(u,p(-m,a,h),p(m,a,h),p(m,a,-h),p(-m,a,-h),c)}gable(e,t,n,r,i,a,o,s,c,l,u,d=.5){let f=Math.cos(c),p=Math.sin(c),m=(e,t,a)=>[n+e*f+a*p,r+t,i-e*p+a*f],h=a/2+d,g=s/2+d,_=-d*(o/(a/2));this.quad(e,m(h,_,g),m(h,_,-g),m(0,o,-g),m(0,o,g),l),this.quad(e,m(-h,_,-g),m(-h,_,g),m(0,o,g),m(0,o,-g),l),this.quad(e,m(h,_-.05,-g),m(h,_-.05,g),m(0,o-.18,g),m(0,o-.18,-g),l),this.quad(e,m(-h,_-.05,g),m(-h,_-.05,-g),m(0,o-.18,-g),m(0,o-.18,g),l),this.quad(t,m(-a/2,0,s/2),m(a/2,0,s/2),m(0,o,s/2),m(0,o,s/2),u),this.quad(t,m(a/2,0,-s/2),m(-a/2,0,-s/2),m(0,o,-s/2),m(0,o,-s/2),u)}build(e){let t=this.s[e];if(!t)return null;let n=new lo;return n.setAttribute(`position`,new K(t.p,3)),n.setAttribute(`normal`,new K(t.n,3)),n.setAttribute(`uv`,new K(t.u,2)),n.setAttribute(`color`,new K(t.c,3)),n.setIndex(t.i),n}},Ty=e=>{let t=new G(e);return[t.r,t.g,t.b]};function Ey(e,t,n,r=.45){let i=new md({map:e,color:t,alphaTest:r,side:2});return i.customProgramCacheKey=()=>`fol`+n,i.onBeforeCompile=e=>{e.uniforms.uT=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 ip=instanceMatrix[3].xyz; float a=uT*1.7+ip.x*.13+ip.z*.17; float k=${n.toFixed(3)}*position.y; transformed.x+=k*(sin(a)+.4*sin(a*2.7+position.y)); transformed.z+=k*cos(a*.8+position.x); }
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,Ep.normal_fragment_begin.replace(/gl_FrontFacing\s*\?\s*1\.0\s*:\s*-\s*1\.0/,`1.0`))},i}function e2(e){let t={p:[],n:[],u:[],i:[]},n=new xy;for(let r of e){let e=t.p.length/3;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){n.set(e*r.r,i*r.r*(r.asp??1),0).applyMatrix4(r.rot).add(r.p),t.p.push(n.x,n.y,n.z);let a=r.n?r.n:n.clone().sub(r.c).normalize();t.n.push(a.x,a.y,a.z),t.u.push((e+1)/2,(i+1)/2)}t.i.push(e,e+1,e+2,e,e+2,e+3)}let r=new lo;return r.setAttribute(`position`,new K(t.p,3)),r.setAttribute(`normal`,new K(t.n,3)),r.setAttribute(`uv`,new K(t.u,2)),r.setIndex(t.i),r}var t2=e=>new Sy().makeRotationFromEuler(new dr(e()*6.28,e()*6.28,e()*6.28));function n2(e,t,n=6){let r=[],i=[],a=[],o=[];e.forEach((e,o)=>{for(let s=0;s<=n;s++){let c=s/n*6.283,l=Math.cos(c),u=Math.sin(c);r.push(e.x+l*t[o],e.y,e.z+u*t[o]),i.push(l,0,u),a.push(s/n,o)}});for(let t=0;t<e.length-1;t++)for(let e=0;e<n;e++){let r=t*(n+1)+e,i=r+n+1;o.push(r,i,r+1,r+1,i,i+1)}let s=new lo;return s.setAttribute(`position`,new K(r,3)),s.setAttribute(`normal`,new K(i,3)),s.setAttribute(`uv`,new K(a,2)),s.setIndex(o),s}function r2(e,t){let n=new pi,r=new Cs(t.geo,t.mats,1);r.setMatrixAt(0,new Sy),r.setColorAt(0,new G(1,1,1)),r.frustumCulled=!1,n.add(r,new ap(0xffffff,Math.PI*.62),new ff(0xffffff,3355443,Math.PI*.42));let i=new np(-t.w/2,t.w/2,t.h,-.3,.1,100);i.position.set(0,0,40);let a=new Tn(256,256,{type:g,generateMipmaps:!0,minFilter:c}),o=e.r,s=o.getClearColor(new G),l=o.getClearAlpha();o.setClearColor(3815988,0),o.setRenderTarget(a),o.clear(),o.render(n,i),o.setRenderTarget(null),o.setClearColor(s,l),r.dispose();let u=new lo,d=[],f=[],p=[],m=[];for(let e of[0,Math.PI/2]){let n=d.length/3,r=Math.cos(e)*t.w/2,i=Math.sin(e)*t.w/2;d.push(-r,-.3,-i,r,-.3,i,r,t.h,i,-r,t.h,-i);for(let t of[-1,1,1,-1])f.push(t*Math.cos(e)*.5,.75,t*Math.sin(e)*.5);p.push(0,0,1,0,1,1,0,1),m.push(n,n+1,n+2,n,n+2,n+3)}return u.setAttribute(`position`,new K(d,3)),u.setAttribute(`normal`,new K(f,3)),u.setAttribute(`uv`,new K(p,2)),u.setIndex(m),{geo:u,mat:Ey(a.texture,0xffffff,.001,.3),rt:a}}function i2(e,t){let{gfx:n,scene:r,terrain:i,map:a,colliders:o}=e,s=function(e){let t=e=>{let t=new md({color:e});return t.customProgramCacheKey=()=>`bark`,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,``)},t},n=e===`low`?.8:e===`medium`?1.1:1.5,r=(e,r,i,a,o,s,c)=>{o=Math.round(o*n),s/=Math.sqrt(n)**.7;let l=lv(r),u=[],d=[],f=i*.42;d.push(n2([new xy(0,-.6,0),new xy(.1,f*.5,0),new xy(0,f,.1),new xy(.1,i*.7,0)],[.32,.22,.17,.05]));for(let e=0;e<7;e++){let t=e/7*6.28+l(),n=e===0?0:a*(.45+l()*.25),r=new xy(Math.cos(t)*n,i*(.6+l()*.26),Math.sin(t)*n);u.push([r,a*(.42+l()*.18)]);let o=n2([new xy(0,f*(.7+l()*.3),0),r.clone().lerp(new xy(0,f,0),.45),r],[.11,.07,.02],4);d.push(o)}let p=new xy(0,i*.55,0),m=[];for(let e=0;e<o;e++){let[t,n]=u[e%7],r=new xy(l()-.5,(l()-.45)*.85,l()-.5).normalize().multiplyScalar(n*(.55+l()*.45));m.push({p:t.clone().add(r),r:s*(.75+l()*.5),rot:t2(l),c:p})}let h=e2(m),g=dy(d),_=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)r.fill(t(n.getX(e),n.getY(e),n.getZ(e)),e*3,e*3+3);e.setAttribute(`color`,new ba(r,3))};_(g,()=>1),_(h,(e,t,n)=>{let r=9;for(let[i,a]of u)r=Math.min(r,Math.hypot(e-i.x,t-i.y,n-i.z)/a);return Z(.42,1.12,ov(.35,1.15,r))*Z(.72,1.08,ov(i*.45,i,t))});let v=Ey(ny(e),0xffffff,.006);return v.vertexColors=!0,{geo:dy([g,h],!0),mats:[t(c),v],w:a*2.5,h:i*1.12,r:.32}},i=(e,n,r,i)=>{let a=lv(e),o=[],s=[],c=[],l=[];for(let e=0;e<9;e++){let t=e/8,i=n*(.2+.8*t)+n*.1,u=i-n*(.21-.05*t),d=r*(1-t*.9)*(.9+a()*.2),f=o.length/3,p=a()*6;for(let t=0;t<=10;t++){let r=t/10*6.283+p,a=1+.16*Math.sin(t*2.4+e),l=Math.cos(r),f=Math.sin(r);o.push(l*d*.06,i,f*d*.06,l*d*.6*a,Z(i,u,.42),f*d*.6*a,l*d*a,u-.1*a*n*.12,f*d*a);for(let e of[.9,.7,.45])s.push(l*.7,e,f*.7);let m=t/10*2;c.push(m,1,m,.55,m,.03)}for(let e=0;e<10;e++)for(let t=0;t<2;t++){let n=f+e*3+t;l.push(n,n+1,n+3,n+3,n+1,n+4)}}let u=new lo;u.setAttribute(`position`,new K(o,3)),u.setAttribute(`normal`,new K(s,3)),u.setAttribute(`uv`,new K(c,2)),u.setIndex(l);let d=ny(`needle`);d.wrapS=er;let f=Ey(d,0xffffff,.003,.35);if(i){let e=f.onBeforeCompile;f.customProgramCacheKey=()=>`snowpine`,f.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.5,1.6,1.75),smoothstep(.36,.72,vMapUv.y+diffuseColor.g*.5));`).replace(`#include <color_fragment>`,`vec3 sn=diffuseColor.rgb; 
#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,sn*.55,smoothstep(.6,1.1,sn.r));`)}}return{geo:dy([n2([new xy(0,-.6,0),new xy(0,n*.9,0)],[.28,.05]),u],!0),mats:[t(4864042),f],w:r*2.3,h:n*1.13,r:.3}},a=e=>{let n=lv(e),r=[],i=[];for(let e=0;e<=8;e++){let t=e/8;r.push(new xy(1.5*t*t,8.5*t-.4,.2*t)),i.push(.27-.13*t+e%2*.012)}let a=r[8],o=[],s=[],c=[],l=[];for(let e=0;e<15;e++){let t=e/15*6.28*2+n()*.4,r=e<7?.75:.25,i=3.6+n()*.7,u=Math.cos(t),d=Math.sin(t),f=o.length/3;for(let e=0;e<=6;e++){let t=e/6,n=i*t*(1-.18*t),l=a.y+r*i*t*.75-2.6*t*t*(1.15-r*.4);for(let e of[-1,0,1])o.push(a.x+u*n-d*e*.72,l-Math.abs(e)*.24,a.z+d*n+u*e*.72),s.push(u*.3-d*e*.3,.9,d*.3+u*e*.3),c.push(t,.5+e*.5)}for(let e=0;e<6;e++)for(let t=0;t<2;t++){let n=f+e*3+t;l.push(n,n+1,n+3,n+1,n+4,n+3)}}let u=new lo;return u.setAttribute(`position`,new K(o,3)),u.setAttribute(`normal`,new K(s,3)),u.setAttribute(`uv`,new K(c,2)),u.setIndex(l),{geo:dy([n2(r,i,7),u],!0),mats:[t(9073752),Ey(ny(`palm`),0xffffff,.007,.35)],w:9.5,h:11.5,r:.28}};return{autumn:()=>r(`leaf`,5,11,4.2,150,1.05,5127214),birch:()=>r(`leaf`,19,13,3.1,120,.95,0xc9c4b8),cherry:()=>r(`blossom`,9,7.5,4.4,150,1,4074538),bushy:()=>r(`leaf`,31,7,3.6,110,.95,5917240),pine:()=>i(3,15,3.1),cypress:()=>i(8,11,1.05),big:()=>r(`leaf`,23,15,6.2,210,1.15,3813158),snowpine:()=>i(4,14,3.2,!0),palm:()=>a(2),cactus:()=>{let e=(e,t,n,r,i,a=0,o=0)=>{let s=new gc(i,r,4,10);return s.translate(0,r/2,0),s.rotateZ(o),s.rotateX(a),s.translate(e,t,n),s},t=dy([e(0,-.4,0,4.6,.3),e(.1,1.9,0,.9,.2,0,-1.4),e(1.05,2,0,1.6,.2),e(-.1,2.6,0,.7,.18,0,1.4),e(-.85,2.7,0,1.1,.18)]),n=new md({color:0xffffff});return n.customProgramCacheKey=()=>`cactus`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb*=.65+.45*abs(sin(atan(vO.z,vO.x-(abs(vO.x)>.7?sign(vO.x):0.))*7.));`)},t.clearGroups(),t.addGroup(0,1/0,0),{geo:t,mats:[n],w:3.4,h:6,r:.35}}}}(n.qName),c=lv(a.seed+5),l=[],u=n.q,d=new Sy,f=new an,p=new xy(0,1,0),m=new G,h=new xy,g=new xy;for(let _ of t){let t=s[_.kind](),v=r2(n,t),y=new Map,b=_.tint.map(e=>new G(e)),x=Math.round(_.n*u.trees),S=0;for(let n=0;n<x*14&&S<x;n++){let n,r;if(c()<(_.near??.6)){let t=c()*e.track.n|0,i=(a.halfWidth+4.5+(_.gap??0)+c()**1.7*90)*(c()<.5?1:-1);n=e.track.x[t]+e.track.lx[t]*i,r=e.track.z[t]+e.track.lz[t]*i}else n=(c()-.5)*2*(_.R??1150),r=(c()-.5)*2*(_.R??1150);let s=e.cover?.(n,r)??null,l=i.roadDist(n,r);if(s===null&&l<a.halfWidth+4.2+(_.gap??0)||s===null&&e.tunnelNear?.(n,r)||e.inTown&&!_.town&&e.inTown(n,r)||_.where&&!_.where(n,r))continue;let u=s??i.height(n,r);if(a.water!==void 0&&u<a.water+(_.minH??.8)||u>(_.maxH??260))continue;let d=Math.abs(i.height(n+3,r)-u)+Math.abs(i.height(n,r+3)-u);if(s===null&&d>(_.slope??3.4)||e.track.noise.fbm(n/130+_.kind.length*9,r/130,3)<(_.cl??-.12)||e.blocked?.some(e=>Math.hypot(e[0]-n,e[1]-r)<e[2]))continue;let f=Z(_.s[0],_.s[1],c()),p=Math.floor(n/100)+`,`+Math.floor(r/100);y.has(p)||y.set(p,[]),y.get(p).push([n,u-.15,r,f,c()*6.28,c()*b.length|0,.8+c()*.35]),S++,l<200&&s===null&&o.add({x:n,z:r,r:t.r*f,hard:1,top:u+t.h*f})}for(let[,e]of y){let n=new Cs(t.geo,t.mats,e.length),i=new Cs(v.geo,v.mat,e.length),a=0,o=0;e.forEach(([e,t,r,s,c,l,u],_)=>{a+=e,o+=r,d.compose(g.set(e,t,r),f.setFromAxisAngle(p,c),h.set(s,s*(.9+u*.12),s)),n.setMatrixAt(_,d),i.setMatrixAt(_,d),m.copy(b[l]).multiplyScalar(u),n.setColorAt(_,m),i.setColorAt(_,m)}),n.castShadow=!0,n.visible=!1,r.add(n,i),l.push({near:n,far:i,x:a/e.length,z:o/e.length})}e.dispose.push(()=>v.rt.dispose())}let _=0;e.updaters.push((e,t)=>{if(_++%8)return;let n=u.treeNear;for(let e of l){let r=Math.hypot(e.x-t.position.x,e.z-t.position.z),i=r<n+40;e.near.visible=i,e.far.visible=!i,e.near.castShadow=r<105}})}function a2(e,{tint:t,n=700,s:r=[.7,1.3],w:i=15,inner:a=.6}){let{gfx:o,scene:s,terrain:c,track:l,map:u}=e,d=o.q.grass;if(!d)return;let f=lv(u.seed+77),p=[];for(let e=0;e<3;e++)p.push({p:new xy(0,.36,0),r:.55,asp:.72,rot:new Sy().makeRotationY(e/3*Math.PI),n:new xy(0,1,0)});let m=e2(p),h=Ey(ny(`grass`),0xffffff,.16,.4),g=t.map(e=>new G(e)),_=[],v=new Sy,y=new an,b=new xy(0,1,0),x=new G,S={};for(let e=0;e<l.n;e+=20){let t=Math.round(n*d),o=new Cs(m,h,t),p=0;for(let n=0;n<t;n++){let t=e+f()*20|0,n=l.wrap(t),s=(l.hw+a+f()**1.5*i)*(f()<.5?1:-1),d=l.x[n]+l.lx[n]*s+l.tx[n]*f()*3,m=l.z[n]+l.lz[n]*s+l.tz[n]*f()*3;if(l.query(d,m,n,S),Math.abs(S.d)<l.hw+.4||l.zone[S.i])continue;let h=c.ground(d,m,S);if(u.water!==void 0&&h<u.water+.7||u.sea&&h<3.5)continue;let _=Z(r[0],r[1],f());v.compose(new xy(d,h-.05,m),y.setFromAxisAngle(b,f()*6.28),new xy(_,_*(.7+f()*.6),_)),o.setMatrixAt(p,v),o.setColorAt(p,x.copy(g[f()*g.length|0]).multiplyScalar(.75+f()*.5)),p++}o.count=p,o.receiveShadow=!0,o.visible=!1,s.add(o);let C=l.wrap(e+10);_.push({im:o,x:l.x[C],z:l.z[C]})}let C=3;e.updaters.push((e,t)=>{if(!(C++%8))for(let e of _)e.im.visible=Math.hypot(e.x-t.position.x,e.z-t.position.z)<o.q.grassFar+35})}function o2(e,{n:t,color:n,s:r=[.5,2.6],snow:i}){let{scene:a,terrain:o,track:s,map:c,colliders:l}=e,u=lv(c.seed+9),d=new uv(4),f=new Cu(1,e.gfx.qName===`high`||e.gfx.qName===`ultra`?3:2),p=f.attributes.position,m=new Map;for(let e=0;e<p.count;e++){let t=new xy().fromBufferAttribute(p,e),n=.72+.5*d.fbm(t.x*1.4+t.z,t.y*1.4-t.z,4)+.18*Math.abs(d.get(t.x*3+5,t.z*3+t.y));p.setXYZ(e,t.x*n,t.y*n*.75,t.z*n)}f.computeVertexNormals();let h=new J({color:n,roughness:.95}),g=ty();h.customProgramCacheKey=()=>`rock`+!!i,h.onBeforeCompile=e=>{e.uniforms.det={value:g.detail},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO; varying float vU;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position; vU=normalize(mat3(instanceMatrix)*normal).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO; varying float vU; uniform sampler2D det;`).replace(`#include <color_fragment>`,`#include <color_fragment>
 float q=texture2D(det,vO.xy*.5+vO.z*.3).g; diffuseColor.rgb*=.4+q*1.1; ${i?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.),smoothstep(.35,.6,vU+q*.2));`:``}`)};let _=new Sy,v=new dr,y=0;for(let n=0;n<t*8&&y<t;n++){let t=u()*s.n|0,n=(s.hw+5+u()**1.5*110)*(u()<.5?1:-1),i=s.x[t]+s.lx[t]*n,a=s.z[t]+s.lz[t]*n,d=o.roadDist(i,a),f=Z(r[0],r[1],u()**2.2)*(d>40?1.8:1);if(d<s.hw+3.5+f)continue;let p=o.height(i,a);if(!((c.sea||c.lake)&&p<-1)&&!(e.tunnelNear?.(i,a)||e.inTown?.(i,a)||e.blocked?.some(e=>Math.hypot(e[0]-i,e[1]-a)<e[2]))){_.makeRotationFromEuler(v.set(u()*.4,u()*6.28,u()*.4)).scale(new xy(f,f*(.7+u()*.6),f)).setPosition(i,p+f*.12,a);{y++;let e=Math.floor(i/130)+`,`+Math.floor(a/130);(m.get(e)??m.set(e,[]).get(e)).push(_.clone())}f>.55&&l.add({x:i,z:a,r:f*.72,hard:1,top:p+f})}}let b=[];for(let e of m.values()){let t=new Cs(f,h,e.length);e.forEach((e,n)=>t.setMatrixAt(n,e)),t.receiveShadow=!0,t.computeBoundingSphere(),a.add(t),b.push(t)}let x=5;e.updaters.push((e,t)=>{if(!(x++%8))for(let e of b){let n=e.boundingSphere.center.distanceTo(t.position);e.castShadow=n<140,e.visible=n<750}})}var s2=class{constructor(e){this.ctx=e,this.list=[]}addSet(e,t,n,r){let i=new Cs(e,t,n.length),a=new Sy;return n.forEach(([n,o,s,c],l)=>{a.makeRotationY(c).setPosition(n,o,s),i.setMatrixAt(l,a),this.ctx.colliders.add({x:n,z:s,r:r.r,soft:{im:i,i:l,geo:e,mats:t,x:n,y:o,z:s,a:c,...r,alive:!0}})}),i.castShadow=!0,this.ctx.scene.add(i),i.frustumCulled=!1,this.list.push(i),i}static hit(e){e.alive=!1,e.im.setMatrixAt(e.i,new Sy().makeScale(0,0,0)),e.im.instanceMatrix.needsUpdate=!0}};function c2(e,t){let{scene:n,map:r,terrain:i,track:a}=e,o=lv(r.seed+3),s=[[0,-7],[1.6,-6.9],[2.4,-5.6],[4.6,-2.6],[6.2,.6],[6.6,3],[6,5.6],[4.3,7.8],[2,9],[0,9.3]].map(([e,t])=>new U(e,t)),c=[[0xff2e74,0xffd23e],[1484248,0xffffff],[8015359,0xff9a2e],[0xe8362e,0xffffff],[1619338,0xffe08a]],l=[];for(let e=0;e<t;e++){let t=new wu(new pl(s).getPoints(20),24).toNonIndexed(),r=[],u=t.attributes.position,[d,f]=c[e%5].map(e=>new G(e));for(let t=0;t<u.count;t+=6){let n=Math.atan2(u.getX(t)+u.getX(t+1)+u.getX(t+2),u.getZ(t)+u.getZ(t+1)+u.getZ(t+2)),i=u.getY(t),a=Math.floor((n+3.1416)/6.2832*24-.01)%(e%2?4:2)<(e%2?2:1),o=i>6.5||i>1&&i<3?!a:a;for(let e=0;e<6;e++)r.push(...(o?d:f).toArray())}t.setAttribute(`color`,new K(r,3));let p=new ii,m=new q(t,new J({vertexColors:!0,roughness:.6,side:2})),h=new q(new hc(1.5,1.2,1.5).translate(0,-9.5,0),new J({color:7030054}));p.add(m,h);let g=o()*a.n|0,_=(60+o()*220)*(o()<.5?1:-1),v=a.x[g]+a.lx[g]*_,y=a.z[g]+a.lz[g]*_,b=1+o()*.7;p.scale.setScalar(b),p.position.set(v,Math.max(i.height(v,y),0)+35+o()*70,y),p.userData={y:p.position.y,p:o()*6},n.add(p),l.push(p)}e.updaters.push(()=>{for(let e of l)e.position.y=e.userData.y+Math.sin(iy.value*.2+e.userData.p)*4,e.rotation.y=iy.value*.03+e.userData.p})}function l2(e,t,n,r,i,a,o){let s=7+a()*5,c=7+a()*6,l=3+(a()<.45?3:0),u=Ty(o.wall[a()*o.wall.length|0]),d=Ty(o.roof[a()*o.roof.length|0]);e.box(`wall`,t,n-2.5,r,s,l+2.5,c,i,u),o.flat&&a()<.6?(e.box(`wall`,t,n+l,r,s+.3,.45,c+.3,i,u),a()<.6&&e.box(`wall`,t,n+l,r,s*.55,2.6,c*.5,i,u)):e.gable(`roof`,`wall`,t,n+l,r,s,s*(o.pitch??.28),c,i,d,u,.6);let f=Math.cos(i),p=Math.sin(i),m=(e,i,a)=>[t+e*f+a*p,n+i,r-e*p+a*f];for(let t=0;t<l/3;t++)for(let n of[-1,1]){for(let r=0;r<3;r++){let i=(r-1)*c*.3,a=n*(s/2+.03),l=t*3+.9,u=[m(a,l,i+n*.6),m(a,l,i-n*.6),m(a,l+1.3,i-n*.6),m(a,l+1.3,i+n*.6)];if(e.quad(`win`,...u),o.shut)for(let t of[-1,1]){let r=i+t*.85;e.quad(`wall`,m(a,l,r+n*.22),m(a,l,r-n*.22),m(a,l+1.3,r-n*.22),m(a,l+1.3,r+n*.22),Ty(o.shut))}}for(let r=0;r<2;r++){let i=(r-.5)*s*.45,a=n*(c/2+.03),o=t*3+.9;e.quad(`win`,m(i-n*.6,o,a),m(i+n*.6,o,a),m(i+n*.6,o+1.3,a),m(i-n*.6,o+1.3,a))}}return Math.hypot(s,c)/2}function u2(e,t,n,r={}){let{scene:i,terrain:a,track:o,map:s,colliders:c}=e,l=lv(s.seed+61),u=new wy;e.blocked??=[];let d=0;for(let i=0;i<t*30&&d<t;i++){let t=r.cluster?r.cluster[l()*r.cluster.length|0]:l(),i=o.wrap(Math.round((t+(l()-.5)*(r.cluster?.1:0))*o.n)),f=(o.hw+17+l()*(r.depth??60))*(l()<.5?1:-1),p=o.x[i]+o.lx[i]*f,m=o.z[i]+o.lz[i]*f;if(a.roadDist(p,m)<o.hw+13||e.tunnelNear?.(p,m)||e.inTown?.(p,m))continue;let h=a.height(p,m);if(Math.max(Math.abs(a.height(p+6,m)-h),Math.abs(a.height(p,m+6)-h))>2.6||h<(s.water??-99)+4||e.blocked.some(e=>Math.hypot(e[0]-p,e[1]-m)<e[2]+7))continue;let g=Math.atan2(o.tx[i],o.tz[i])+(l()-.5)*.3,_=l2(u,p,h+.4,m,g,l,n);e.blocked.push([p,m,_+3]),c.add({x:p,z:m,r:_*.8,hard:1,top:h+6}),d++}for(let[e,t]of[[`wall`,new J({vertexColors:!0,roughness:.9})],[`roof`,new J({vertexColors:!0,roughness:.85})],[`win`,new J({color:2241348,roughness:.1,metalness:.3,emissive:n.lit??0,emissiveIntensity:n.lit?1.6:0})]]){let n=u.build(e);if(n){let e=new q(n,t);e.castShadow=e.receiveShadow=!0,i.add(e)}}}function d2(e,t){let{track:n,scene:r}=e,i=new J({color:0xc8321e,roughness:.6}),a=new J({color:1841692,roughness:.6}),o=new ii,s=n.barOff+.9;t=n.wrap(t),o.position.set(n.x[t],n.y[t],n.z[t]),o.rotation.y=Math.atan2(n.tx[t],n.tz[t]);let c=(e,t,n,r)=>{let i=new q(e,t);return i.position.set(n,r,0),i.castShadow=!0,o.add(i),i};for(let e of[-1,1])c(new vc(.42,.52,9.4,16),i,e*s,3.4).rotation.z=e*.03,c(new vc(.62,.66,1.3,16),a,e*s,-.5);c(new hc(s*2+2.6,.62,.55),i,0,6.2);let l=new rl([new xy(-s-2.6,8.9,0),new xy(-s*.6,8.2,0),new xy(s*.6,8.2,0),new xy(s+2.6,8.9,0)]),u=(e,t)=>new _l([new U(-t,-e),new U(t,-e),new U(t,e),new U(-t,e)]);c(new xu(u(.42,.34),{steps:20,extrudePath:l}),i,0,-.2),c(new xu(u(.62,.17),{steps:20,extrudePath:l}),a,0,.28),c(new hc(.9,1.5,.3),a,0,7.2),r.add(o)}function f2(e){let t=e.map.id;if(e.breakables=new s2(e),t===`city`?function(e){let{scene:t,track:n,map:r}=e,i=lv(9),a=new uv(2),o=[0,1,2,3].map(t=>ry(t,e.gfx.qName===`low`?.5:1)),s=new Map,c=[`HOTEL`,`PHỞ 24H`,`CÀ PHÊ`,`KARAOKE`,`ARCADE`,`CINEMA`,`SUSHI`,`NHÀ HÀNG`,`BAR`,`GARAGE`,`NEON`,`TRÀ SỮA`,`BOWLING`,`LẨU`,`STUDIO`,`MARKET`],l=[`#ff2e74`,`#19c8ff`,`#ffd23e`,`#9d5cff`,`#36f0a0`,`#ff6a2e`],u=Tv(2048,1024,e=>{c.forEach((t,n)=>{let r=n*128,i=l[n%6];e.fillStyle=`#0a0b12`,e.fillRect(r+4,4,120,1016),e.strokeStyle=i,e.lineWidth=6,e.shadowColor=i,e.shadowBlur=16,e.strokeRect(r+14,14,100,996),e.save(),e.translate(r+64,512),e.rotate(Math.PI/2),e.font=`800 104px "Barlow Condensed","Arial Narrow",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff`,e.fillText(t,0,6,940),e.restore(),e.shadowBlur=0})}),d=Tv(1024,128,e=>{for(let t=0;t<8;t++){let n=t*128,r=l[t*5%6],a=e.createLinearGradient(0,20,0,128);a.addColorStop(0,`#fff1d0`),a.addColorStop(1,`#b8702c`),e.fillStyle=`#08090d`,e.fillRect(n,0,128,128),e.fillStyle=t%3==2?`#1a2440`:a,e.fillRect(n+6,40,116,84),e.fillStyle=r,e.fillRect(n+6,8,116,26),e.fillStyle=`rgba(0,0,0,.6)`;for(let t=0;t<6;t++)e.fillRect(n+10+i()*100,70+i()*30,5+i()*14,60);e.fillStyle=`#08090d`,e.fillRect(n+62,40,4,88)}});d.wrapS=er;let f=(e,t,r,i)=>{let a=1e9,o=0;for(let s=0;s<n.n;s+=2){let c=Math.max(Math.abs(n.x[s]-e)-r,0),l=Math.max(Math.abs(n.z[s]-t)-i,0),u=c*c+l*l;u<a&&(a=u,o=s)}return[Math.sqrt(a),o]},p=[];for(let e=-13;e<13;e++)for(let t=-13;t<13;t++){let r=(e+.5)*110,o=(t+.5)*110,c=Math.max(Math.abs(r),Math.abs(o))>620,u=Math.floor(e/3)+`,`+Math.floor(t/3),d=s.get(u)??s.set(u,new wy).get(u);if(c&&i()<.25)continue;if(!c){let[e]=f(r,o,43,43);e>10&&d.box(`walk`,r,.02,o,86,.16,86,0,[.12,.12,.135])}let m=c||i()<.25?1:2,h=84/m;for(let e=0;e<m;e++)for(let t=0;t<m;t++){let s=r+(e-(m-1)/2)*h,u=o+(t-(m-1)/2)*h,g=h-3-i()*7,_=h-3-i()*7,[v,y]=c?[99,0]:f(s,u,g/2,_/2);if(v<n.hw+3.2||!c&&i()<.05)continue;let b=i()*4|0,x=ov(-.3,.55,a.fbm(r/420,o/420,3)),S=Math.round((14+26*i()+x*x*150*(.4+i())+(c?20+i()*40:0))/3.4)*3.4,C=.65+i()*.5,w=[C,C,C*(.95+i()*.12)],T=[24,54.4,(i()*8|0)/8,(i()*16|0)/16];if(d.box(`walk`,s,0,u,g,4.6,_,0,[.05,.05,.06]),!c)for(let[e,t,n,r]of[[0,_/2+.05,g,0],[0,-_/2-.05,g,Math.PI],[g/2+.05,0,_,Math.PI/2],[-g/2-.05,0,_,-Math.PI/2]]){let a=Math.cos(r),o=Math.sin(r),c=(n,r)=>[s+e+n*a,r,u+t-n*o],l=i()*8|0;d.quad(`shop`,c(-n/2,.15),c(n/2,.15),c(n/2,4.4),c(-n/2,4.4),[1,1,1],[l/8,0,l/8+n/44,0,l/8+n/44,1,l/8,1])}let E=4.6,D=g,O=_,k=S>60?2+(i()*2|0):1;for(let e=0;e<k;e++){let t=Math.round((e===k-1?S+4.6-E:S/k*(.8+i()*.5))/3.4)*3.4;if(t<=3)break;d.box(`f`+b,s,E,u,D,t,O,0,w,T,`walk`),E+=t,D*=.78,O*=.78}if(d.box(`walk`,s+(i()-.5)*D*.5,E,u+(i()-.5)*O*.4,5,3,4,0,[.08,.08,.1]),S>75&&(d.box(`walk`,s,E,u,.5,14,.5,0,[.1,.1,.1]),p.push([s,E+14,u]),i()<.7)){let e=Ty(l[i()*6|0]).map(e=>e*2.2);for(let[t,n,r,i]of[[0,O*.64+.25,D*1.28,.3],[0,-O*.64-.25,D*1.28,.3],[D*.64+.25,0,.3,O*1.28],[-D*.64-.25,0,.3,O*1.28]])d.box(`neon`,s+t,E-.9,u+n,r,.6,i,0,e)}if(!c&&v<26){let e=1+(i()*2.4|0);for(let t=0;t<e;t++){let r=n.x[y]-s,a=n.z[y]-u,o=Math.abs(r)/g>Math.abs(a)/_,c=Math.sign(o?r:a),l=i()*16|0,f=8+i()*5,p=f/8,m=5.5+i()*5,h=(t/e-.4+i()*.2)*(o?_:g)*.9,v=(o?g:_)/2+.2,b=(e,t)=>o?[s+c*(v+e),t,u+h]:[s+h,t,u+c*(v+e)],x=(e,t)=>o?[e[0],e[1],e[2]+t]:[e[0]+t,e[1],e[2]],S=l/16+.002,C=(l+1)/16-.002;for(let e of[-.12,.12]){let t=o?c*e>0?-1:1:c*e>0?1:-1,n=x(b(0,m),e),r=x(b(p,m),e),i=x(b(p,m+f),e),a=x(b(0,m+f),e);t>0?d.quad(`sign`,n,r,i,a,[1,1,1],[S,0,C,0,C,1,S,1]):d.quad(`sign`,r,n,a,i,[1,1,1],[S,0,C,0,C,1,S,1])}}}}}let m={walk:new J({vertexColors:!0,roughness:.6}),sign:new So({map:u,color:new G(1.9,1.9,1.9)}),shop:new So({map:d,color:new G(1.15,1.15,1.15)}),neon:new So({vertexColors:!0})};o.forEach((e,t)=>m[`f`+t]=new J({map:e.map,emissiveMap:e.emis,emissive:0xffffff,emissiveIntensity:1.25,vertexColors:!0,roughness:t===2?.15:.6,metalness:t===2?.55:.1}));for(let[,e]of s)for(let n in e.s){let r=new q(e.build(n),m[n]);r.receiveShadow=n===`walk`,t.add(r)}let h=[],g=Math.floor(n.length/30),_=dy([dy([new vc(.07,.12,8,8).translate(0,4,0),new vc(.05,.05,2.6,6).rotateZ(Math.PI/2-.12).translate(1.25,8.1,0)]),new hc(.9,.08,.3).translate(2.5,8.2,0)],!0);for(let e=0;e<g;e++)for(let t of[-1,1]){let r=n.wrap(Math.round((15+e*30)/n.ds)),i=t*(n.barOff+.9);h.push([n.x[r]+n.lx[r]*i,n.y[r],n.z[r]+n.lz[r]*i,Math.atan2(-n.lz[r]*-t,n.lx[r]*-t)])}let v=new Cs(_,[new J({color:3159100,metalness:.6,roughness:.4}),new So({color:new G(7,4.6,2.4)})],h.length),y=new Sy;h.forEach(([e,t,n,r],i)=>{y.makeRotationY(r).setPosition(e,t,n),v.setMatrixAt(i,y)}),t.add(v);let b=(e,n,r)=>{let i=new lo;i.setAttribute(`position`,new K(e.flat(),3));let a=new cc(i,new rc({map:ty().glow,color:n,size:r,transparent:!0,depthWrite:!1,blending:2,opacity:.55}));return t.add(a),a};b(h.map(([e,t,n,r])=>[e+Math.cos(r)*2.5,t+8.1,n-Math.sin(r)*2.5]),new G(1.2,.75,.38),5);let x=b(p,new G(2,.1,.05),9);e.updaters.push(()=>{x.material.opacity=.25+.75*Math.max(0,Math.sin(iy.value*2))}),function(e,t,n,r){let i=new ii,a=new ii;i.position.set(t,0,n);let o=new J({color:0xaab0c0,metalness:.6,roughness:.4}),s=new So({color:0xffffff});s.onBeforeCompile=e=>{e.uniforms.uT=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO; uniform float uT;`).replace(`#include <color_fragment>`,`float q=sin(atan(vO.y,vO.x)*4.+uT*1.5)*.5+.5; diffuseColor.rgb=mix(vec3(2.6,.2,1.),vec3(.2,1.4,2.6),q);`)},s.customProgramCacheKey=()=>`ferris`;for(let e of[-1.6,1.6])a.add(new q(new nd(r,.28,6,90).translate(0,0,e),s)),a.add(new q(new nd(r*.66,.14,6,60).translate(0,0,e),s));let c=[];for(let e=0;e<20;e++)c.push(new hc(.16,r,.16).translate(0,r/2,0).rotateZ(e/20*6.283));a.add(new q(dy(c),o));let l=[];for(let e=0;e<20;e++){let t=new q(new gc(1.2,1.1,4,10),new J({color:[0xff2e74,1689855,0xffd23e][e%3],emissive:[0xff2e74,1689855,0xffd23e][e%3],emissiveIntensity:.6}));i.add(t),l.push(t)}a.position.y=46,i.add(a);for(let e of[-3,3])for(let t of[-1,1]){let n=new q(new hc(.8,Math.hypot(14,46),.8),o);n.position.set(t*7,23,e),n.rotation.z=t*Math.atan2(14,46),i.add(n)}e.scene.add(i),e.updaters.push(e=>{a.rotation.z+=e*.05,l.forEach((e,t)=>{let n=a.rotation.z+t/20*6.283;e.position.set(Math.cos(n)*r,46+Math.sin(n)*r-1.6,0)})})}(e,-20,20,38)}(e):function(e){let{track:t,terrain:n}=e,r=(e,r,i)=>{if(n.roadDist(e,r)>i)return 0;let a=t.near(e,r,60);return a.i>=0&&a.d<i?t.zone[a.i]:0};e.inTown=(e,n)=>r(e,n,t.hw+19)===1,e.tunnelNear=(e,t)=>r(e,t,52)===2,function(e){let t=hy[e.map.style],{scene:n,track:r,terrain:i,breakables:a}=e,[o,s]=by(r,1),c=r.hw,l=new wy,u=lv(12),d=(e,t,r=!0)=>{let i=new q(e,t);return i.castShadow=r,i.receiveShadow=!0,n.add(i),i},f=py({map:vy(gy(),.25,.25),roughness:.42}),p=py({color:9407104,roughness:.6}),m=Tv(512,256,e=>{let t=lv(9);e.fillStyle=`#4c463c`,e.fillRect(0,0,512,256);for(let n=0;n<6;n++){let r=-20*t();for(;r<512;){let i=40+t()*60,a=105+t()*65;e.fillStyle=`rgb(${a|0},${a*.95|0},${a*.86|0})`,e.beginPath(),e.roundRect(r+2,n*43+2,i-4,39,7),e.fill(),r+=i}}my(e,512,256,t,30,.35)}),h=py({map:vy(m,.28,.5),roughness:.85});t.snow&&(f.color.set(0xe9f0f8),f.roughness=.85,f.map=null,p.color.set(0xb8c2cc)),t.flat&&f.color.set(0xe0b48c);for(let e of[1,-1])d(yy(r,o,s,e,[[c+.1,-.05],[c+.12,.13],[c+.4,.145]]),p,!1),d(yy(r,o,s,e,[[c+.4,.14],[c+9,.14],[c+9.05,-3]]),f,!1);let g=t.walls.map(([e,t,n],r)=>py({map:vy(function(e,t,n,r){let i=r===`stone`;return Tv(1024,768,(a,o,s)=>{let c=lv(n);if(a.fillStyle=e,a.fillRect(0,0,o,s),i)for(let e=0;e<32;e++)for(let t=-1;t<22;t++){let n=105+c()*70;a.fillStyle=`rgb(${n|0},${n*.94|0},${n*.84|0})`,a.beginPath(),a.roundRect(t*50+e%2*24+c()*5,e*24+1,46-c()*8,21,4),a.fill()}if(r===`plank`)for(let e=0;e<s;e+=16)a.fillStyle=`rgba(${c()<.5?`0,0,0`:`255,220,170`},${.05+c()*.13})`,a.fillRect(0,e,o,16),a.fillStyle=`rgba(0,0,0,.42)`,a.fillRect(0,e+14,o,2);for(let e=0;e<5e3;e++)a.fillStyle=`rgba(${c()<.5?`0,0,0`:`255,240,210`},${c()*.06})`,a.fillRect(c()*o,c()*s,3+c()*14,2+c()*8);my(a,o,s,c,60,.3),a.fillStyle=`rgba(235,220,190,.35)`;for(let e=0;e<3;e++)a.fillRect(0,e*256+248,o,7);if(r===`timber`){a.strokeStyle=`#3e2818`,a.lineWidth=15;for(let e=0;e<=3;e++)a.beginPath(),a.moveTo(0,e*256),a.lineTo(o,e*256),a.stroke();for(let e=0;e<=4;e++)a.beginPath(),a.moveTo(e*256,0),a.lineTo(e*256,s),a.stroke();a.lineWidth=11;for(let e=0;e<3;e++)for(let t=0;t<4;t++)(e+t)%2&&(a.beginPath(),a.moveTo(t*256+8,e*256+250),a.lineTo(t*256+62,e*256+8),a.moveTo(t*256+248,e*256+250),a.lineTo(t*256+194,e*256+8),a.stroke())}for(let e=0;e<3;e++)for(let n=0;n<4;n++){let r=n*256+84,i=e*256+58,o=c();a.fillStyle=`rgba(225,212,186,.9)`,a.fillRect(r-9,i-11,106,156),a.fillStyle=`#12161a`,a.fillRect(r,i,88,136);let s=a.createLinearGradient(0,i,0,i+136),l=c()<.2;s.addColorStop(0,l?`#d99a4a`:`#5d6c76`),s.addColorStop(1,l?`#6a3c14`:`#1a2126`),a.fillStyle=s,a.fillRect(r+5,i+5,78,126),a.fillStyle=`#d8ccb4`,a.fillRect(r+44-3,i,6,136),a.fillRect(r,i+46,88,5);let u=e=>{a.fillStyle=t,a.fillRect(e,i-3,46,142),a.fillStyle=`rgba(0,0,0,.34)`;for(let t=0;t<17;t++)a.fillRect(e+6,i+5+t*7.6,34,3.4);a.strokeStyle=`rgba(0,0,0,.45)`,a.strokeRect(e,i-3,46,142)};o<.16?(u(r-2),u(r+88-44)):(u(r-56),u(r+88+10)),a.fillStyle=`rgba(0,0,0,.3)`,a.fillRect(r-12,i+136+9,112,7)}})}(e,t,40+r,n)),roughness:.92})),_=(e,t)=>{let n=t*(c+55);return i.height(r.x[e]+r.lx[e]*n,r.z[e]+r.lz[e]*n)<r.y[e]-4},v=(e,t,n)=>{let i=1e9;for(let n=o-20;n<=s+20;n++){let a=r.wrap(n);i=Math.min(i,Math.hypot(r.x[a]-e,r.z[a]-t))}return i-n};e.blocked??=[];let y=0;for(let n of[1,-1]){let i=o+2;for(;i<s-4;){let a=9+(u()*3|0)*3,o=a/r.ds,f=r.wrap(Math.round(i+o/2)),p=_(f,n),m=u()<(p?.5:.12),g=Math.atan2(r.tx[f],r.tz[f])+(n>0?-Math.PI/2:Math.PI/2),b=9+u()*2,x=n*(c+5.6+b/2),S=r.x[f]+r.lx[f]*x,C=r.z[f]+r.lz[f]*x,w=r.y[f]+.1;if(m){if(p){let e=Math.round(i+o);d(yy(r,Math.round(i),Math.min(e,s),n,[[c+5.5,.1],[c+5.5,1.05],[c+5.95,1.08],[c+5.95,-4]]),h)}i+=o;continue}if(v(S,C,b/2)<c+3){i+=2;continue}let T=(2+(u()*2.3|0))*3.2,E=y=(y+1+(u()*3|0))%5,D=.95+u()*.3,O=[D,D,D],k=Math.cos(g),A=Math.sin(g),j=(e,t,n)=>[S+e*k+n*A,w+t,C-e*A+n*k];l.box(`stone`,S,w-5,C,a,8.4,b,g,[.62,.6,.56],[2.6,1.3,0,0]),l.box(`f`+E,S,w+3.4,C,a-.04,T,b-.04,g,O,[12,9.6,(u()*4|0)/4,0]),l.box(`trim`,S,w+3.4-.12,C,a+.18,.24,b+.18,g,[.5,.47,.42]);let ee=u()*8|0,M=Math.round(a/3),N=b/2+.03;for(let e=0;e<M;e++){let t=-a/2+e*3+.05,n=(ee+e*3)%8/8;if(l.quad(`shop`,j(t,.02,N),j(t+2.9,.02,N),j(t+2.9,3.25,N),j(t,3.25,N),[1,1,1],[n,0,n+.125,0,n+.125,1,n,1]),u()<.42){let e=u()*3|0;l.quad(`awn`+e,j(t+.1,2.2,N+1.5),j(t+2.8,2.2,N+1.5),j(t+2.8,2.75,N),j(t+.1,2.75,N),void 0,[0,0,6,0,6,1,0,1]),l.quad(`awn`+e,j(t+.1,1.9500000000000002,N+1.5),j(t+2.8,1.9500000000000002,N+1.5),j(t+2.8,2.2,N+1.5),j(t+.1,2.2,N+1.5),void 0,[0,0,6,0,6,.2,0,.2])}}if(u()<.4){let e=(u()-.5)*(a-5);l.box(`trim`,...j(e,6.5,N+.5),2.4,.1,1.1,g,[.45,.43,.4]);for(let t=0;t<13;t++)l.box(`iron`,...j(e-1.15+t*.19,6.6,N+1),.03,.9,.03,g,[.03,.03,.03]);l.box(`iron`,...j(e,7.5,N+1),2.4,.05,.05,g,[.03,.03,.03])}if(t.flat){let e=3.4+T;l.box(`f`+E,S,w+e,C,a+.1,.8,b+.1,g,O,[12,9.6,.02,.94]),l.box(`trim`,S,w+e+.8,C,a+.25,.12,b+.25,g,[.5,.3,.18]);for(let t=0;t<a/1.5;t++)l.box(`trim`,...j(-a/2+.7+t*1.5,e-.35,b/2+.25),.2,.2,.7,g,[.22,.12,.07])}else{let e=3.4+T,n=t.snow?1:.55,r=(t.snow?2.6:1.9)+u()*.8,i=(t,n,r)=>j(t,e+n,r),o=a/2+n,s=b/2+n,c=o-Math.min(o,s)*.95,d=(e,t)=>[0,0,e/3,0,e/3*(.5+t/2),1.6,e/3*(.5-t/2),1.6];for(let e of[1,-1])l.quad(`roof`,i(-o*e,-.1,s*e),i(o*e,-.1,s*e),i(c*e,r,0),i(-c*e,r,0),[1,1,1],d(a,c/o)),l.quad(`roof`,i(o*e,-.1,s*e),i(o*e,-.1,-s*e),i(c*e,r,0),i(c*e,r,0),[1,1,1],d(b,0));l.box(`trim`,S,w+e-.22,C,o*2,.14,s*2,g,[.32,.25,.18]),l.box(`stone`,...i(a*(u()-.5)*.5,.4,-b*.2),.7,2.2,.7,g,[.7,.62,.55],[2,2,0,0])}e.blocked.push([S,C,Math.hypot(a,b)/2+1]),i+=o+(u()<.25?1.2:.1)}}let b=t.roof?new G(...t.roof.map(e=>e*1.5)):new G(1,1,1),x={stone:py({map:vy(m.clone()),vertexColors:!0,roughness:.9}),trim:py({vertexColors:!0,roughness:.85}),iron:py({vertexColors:!0,roughness:.5,metalness:.5}),roof:py({side:2,map:t.snow?null:vy(_y()),color:t.snow?0xf0f5fb:b,vertexColors:!0,roughness:t.snow?.95:.7}),shop:py({map:function(e,t){let n=t.names,r=t.shop??[`#1f4a3c`,`#6b2420`,`#2a3c5a`,`#4a3420`];return Tv(2048,256,(t,i,a)=>{let o=lv(e);t.fillStyle=`#8c8272`,t.fillRect(0,0,i,a);for(let e=0;e<8;e++)for(let n=-1;n<34;n++){let r=112+o()*46;t.fillStyle=`rgb(${r|0},${r*.94|0},${r*.84|0})`,t.fillRect(n*64+e%2*32+1,e*32+1,61,29)}n.forEach((e,n)=>{let i=n*256;t.fillStyle=r[n%4],t.fillRect(i+22,44,212,212),t.fillStyle=`#15110d`,t.fillRect(i+32,84,128,142);let a=t.createLinearGradient(0,84,0,226);a.addColorStop(0,`#ffcf86`),a.addColorStop(1,`#7a4218`),t.fillStyle=a,t.fillRect(i+36,88,58,134),t.fillRect(i+98,88,58,134),t.fillStyle=`rgba(20,10,4,.65)`;for(let e=0;e<9;e++)t.fillRect(i+38+o()*108,158+o()*34,6+o()*14,60);t.fillStyle=`#1b130d`,t.fillRect(i+172,84,50,172),t.fillStyle=`#c98d4a`,t.fillRect(i+179,94,36,78),t.fillStyle=`#e8d3a0`,t.font=`600 32px "Barlow Condensed",serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,i+128,65,196)}),my(t,i,a,o,40,.3)})}(3,t),roughness:.6})};{let e=Tv(8,8,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,8,8)});x.shop.emissive=new G(1,.75,.45),x.shop.emissiveMap=x.shop.map,x.shop.emissiveIntensity=.32,e.dispose()}[[`#a83a30`,`#e8dcc4`],[`#2f5a48`,`#e8dcc4`],[`#c08a34`,`#efe4cc`]].forEach(([e,t],n)=>x[`awn`+n]=py({map:vy(Tv(64,8,n=>{n.fillStyle=e,n.fillRect(0,0,64,8),n.fillStyle=t,n.fillRect(32,0,32,8)})),side:2,roughness:.9})),g.forEach((e,t)=>{e.vertexColors=!0,x[`f`+t]=e});for(let e in l.s)d(l.build(e),x[e],e!==`shop`);let S=(e,t)=>(e=r.wrap(e),[r.x[e]+r.lx[e]*t,r.y[e]+.14,r.z[e]+r.lz[e]*t,Math.atan2(r.tx[e],r.tz[e])]),C=py({color:1316376,roughness:.45,metalness:.5}),w=(e,t,n,r,i,a)=>new hc(e,t,n).translate(r,i,a),T=(e,t,n,r,i,a,o=10)=>new vc(e,t,n,o).translate(r,i,a),E=dy([dy([T(.16,.22,.5,0,.25,0),T(.05,.085,3.6,0,2.1,0),T(.09,.09,.08,0,1.4,0),T(.1,.05,.14,0,3.9,0),T(.04,.26,.24,0,4.72,0,6),T(.03,.03,.16,0,4.9,0),T(.17,.12,.05,0,4,0,6),...[0,1,2,3,4,5].map(e=>T(.012,.012,.6,Math.cos(e*Math.PI/3)*.17,4.3,Math.sin(e*Math.PI/3)*.17,4))]),T(.18,.12,.56,0,4.32,0,6)],!0),D=[];for(let e=o+3;e<s;e+=8)for(let t of[1,-1])D.push(S(e+(t>0?0:4),t*(c+1)));a.addSet(E,[C,py({color:0xffe2b0,emissive:0xffb45a,emissiveIntensity:2.2})],D,{r:.16,mass:70});let O=new lo;O.setAttribute(`position`,new K(D.flatMap(([e,t,n])=>[e,t+4.3,n]),3)),n.add(new cc(O,new rc({map:ty().glow,color:new G(1,.62,.28),size:2.4,transparent:!0,depthWrite:!1,blending:2,opacity:.4})));let k=py({color:5913122,roughness:.7}),A=dy([dy([0,1,2].map(e=>w(1.7,.045,.13,0,.46,-.16+e*.16)).concat([0,1].map(e=>w(1.7,.12,.04,0,.64+e*.17,-.27)))),dy([-.7,.7].flatMap(e=>[w(.06,.46,.4,e,.23,0),w(.06,.5,.05,e,.66,-.29)]))],!0),j=dy([dy([T(.4,.4,.04,0,.74,0,18),...[-.75,.75].flatMap(e=>[w(.4,.04,.4,e,.45,0),w(.04,.42,.4,e*1.26,.68,0)])]),dy([T(.03,.03,.74,0,.37,0),T(.24,.26,.03,0,.02,0),...[-.75,.75].flatMap(e=>[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].map(([t,n])=>w(.03,.45,.03,e+t,.22,n)))])],!0),ee=dy([T(.3,.22,.45,0,.22,0,12),new Cu(.42,2).toNonIndexed().translate(0,.72,0).deleteAttribute(`normal`)].map(e=>{let t=e.index?e.toNonIndexed():e;return t.computeVertexNormals(),t}),!0),M=[],N=[],te=[];for(let e=o+5;e<s-2;e+=3)for(let t of[1,-1]){let n=u(),r=S(e,t*(c+(n<.22?2:3.9)));r[3]+=t>0?-Math.PI/2:Math.PI/2,n<.22?(r[3]+=Math.PI,M.push(r)):n<.55?N.push(r):n<.75&&te.push(r)}a.addSet(A,[k,C],M,{r:.6,mass:40}),a.addSet(j,[k,C],N,{r:.7,mass:18}),a.addSet(ee,[py({color:9062960,roughness:.9}),py({color:4151848,roughness:1})],te,{r:.35,mass:25})}(e),function(e){let{scene:t,track:n,terrain:r,map:i}=e,[a,o]=by(n,2),s=n.hw,c=s+1.5,l=n.noise,u=[],d=(e,t)=>u.push([e,t]);d(-s-.1,0),d(-s-.12,.22),d(-c,.24),d(-c,3.1);for(let e=0;e<=16;e++){let t=Math.PI-e/16*Math.PI;d(Math.cos(t)*c,3.1+Math.sin(t)*3.9)}d(c,3.1),d(c,.24),d(s+.12,.22),d(s+.1,0);let f=yy(n,a,o,1,u.map(([e,t])=>[e,t])),p=[],m=[];for(let e=a;e<=o;e++)u.forEach(([e,t])=>{p.push(t),m.push(e)});f.setAttribute(`aH`,new K(p,1)),f.setAttribute(`aO`,new K(m,1));let h=new So({side:2});h.customProgramCacheKey=()=>`tunnel`,h.onBeforeCompile=e=>{e.uniforms.det={value:ty().detail},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aH,aO; varying vec3 vT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vT=vec3(uv.x,aH,aO);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vT; uniform sampler2D det;`).replace(`#include <color_fragment>`,`
    { float v=vT.x,h=vT.y; vec4 d1=texture2D(det,vec2(v*.06,h*.09+vT.z*.03)), d2=texture2D(det,vec2(v*.4,h*.6)), d3=texture2D(det,vec2(v*.018,h*.05)); vec3 c;
      if(h<.26){ c=vec3(.2,.185,.16)*(.6+.7*d1.g); if(abs(vT.z)<${(s+.14).toFixed(2)}) c*=1.15; }
      else if(h<3.1){ vec2 q=vec2(v/1.6,(h-.24)/.36); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float gr=smoothstep(.485,.5,max(f.x,f.y*.98)); c=vec3(.50,.45,.36)*(.78+.3*fract(sin(dot(floor(q),vec2(12.9,78.2)))*437.5)); c*=mix(1.,.55,gr); float st=step(1.42,h)*step(h,1.7)+step(1.82,h)*step(h,1.9); c=mix(c,vec3(.03,.20,.17),st*.92); c*=mix(.62,1.,smoothstep(.2,1.1,h+d1.g*.5)); c*=1.-.45*smoothstep(.52,.75,d3.a+d1.g*.15)-.3*smoothstep(2.3,3.1,h); }
      else { c=vec3(.085,.08,.07)*(.35+.9*d1.g)*(.7+.6*d3.a); float rb=abs(mod(v,12.)-6.)-5.7; c=mix(c,vec3(.15,.145,.13),smoothstep(.0,.1,rb)); }
      if(abs(h-3.12)<.09) c=vec3(.03);
      float lz=mod(v,12.)-6.; float L=exp(-lz*lz/15.); float up=smoothstep(2.6,5.4,h); float li=.24+1.55*L*mix(.55+.3*h/3.,1.15,up)*(1.-.35*smoothstep(6.4,7.,h)); diffuseColor.rgb=c*li*vec3(1.,.92,.78)*mix(.8,.55,smoothstep(3.,3.3,h)); }`)};let g=new q(f,h);t.add(g);let _=(e,t,r)=>{let i=e/n.ds,a=n.wrap(Math.floor(i)),o=i-Math.floor(i),s=n.wrap(a+1);return new tr().makeRotationY(Math.atan2(n.tx[a],n.tz[a])).setPosition(Z(n.x[a],n.x[s],o)+n.lx[a]*t,Z(n.y[a],n.y[s],o)+r,Z(n.z[a],n.z[s],o)+n.lz[a]*t)},v=(e,n,r)=>{let i=new Cs(e,n,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),t.add(i)},y=a*n.ds,b=o*n.ds,x=[],S=[],C=[];for(let e=Math.ceil(y/12);e*12+6<b-1;e++)for(let t of[1,-1])x.push(_(e*12+6,t*2.1,6.72));for(let e=y+4;e<b;e+=8)S.push(_(e,-(c-.05),1)),C.push(_(e,c-.05,1));v(new hc(.42,.08,1.5),new So({color:new G(5.5,5,4.1)}),x),v(new hc(.06,.12,.22),new So({color:new G(3,.15,.08)}),S),v(new hc(.06,.12,.22),new So({color:new G(1.6,1.5,1.3)}),C);let w=(e,t)=>{let i=Math.min(e-a,o-e)*n.ds,s=Z(c+6,50,ov(0,40,i)),u=n.wrap(e),d=n.x[u]+n.lx[u]*t,f=n.z[u]+n.lz[u]*t,p=Z(9.4,19,ov(0,45,i))*Math.max(0,1-Math.abs(t/s)**2.6)+3*l.fbm(d/22,f/22,3)*ov(3,16,i);return Math.max(n.y[u]+(Math.abs(t)<s?Math.max(p,Math.abs(t)<c+.6?7.9:-2):-6),r.height(d,f)-.25)},T=[],E=[],D=[];for(let t=a;t<=o;t++)for(let r=0;r<=25;r++){let i=r/25*2*50-50,a=n.wrap(t),o=n.x[a]+n.lx[a]*i,s=n.z[a]+n.lz[a]*i,c=w(t,i);T.push(o,c,s);let l=e.colorAt(o,s,c);E.push(l.r,l.g,l.b)}for(let e=0;e<o-a;e++)for(let t=0;t<25;t++){let n=e*26+t,r=n+25+1;D.push(n,r,n+1,n+1,r,r+1)}let O=new lo;O.setAttribute(`position`,new K(T,3)),O.setAttribute(`color`,new K(E,3)),O.setIndex(D),O.computeVertexNormals();let k=new q(O,e.groundMat);k.castShadow=k.receiveShadow=!0,t.add(k);let A=new ta().setFromBufferAttribute(O.attributes.position);e.cover=(t,r)=>{if(t<A.min.x||t>A.max.x||r<A.min.z||r>A.max.z)return null;let i=n.query(t,r,-1,e._cq??={});return n.zone[i.i]!==2||Math.abs(i.d)>44||Math.min(i.i-a,o-i.i)*n.ds<14?null:w(i.i,i.d)};let j=vy(Tv(512,256,e=>{let t=lv(9);e.fillStyle=`#4c463c`,e.fillRect(0,0,512,256);for(let n=0;n<6;n++){let r=-20*t();for(;r<512;){let i=40+t()*60,a=105+t()*65;e.fillStyle=`rgb(${a|0},${a*.95|0},${a*.86|0})`,e.beginPath(),e.roundRect(r+2,n*43+2,i-4,39,7),e.fill(),r+=i}}my(e,512,256,t,30,.35)}),.28,.4);for(let[e,r]of[[a,-1],[o,1]]){let a=n.wrap(e),o=new _l([[-c-7,-4],[c+7,-4],[c+7,6.2],[c+3,8.6],[-c-3,8.6],[-c-7,6.2]].map(([e,t])=>new U(e,t))),s=new gl;s.moveTo(-c,-4),s.lineTo(-c,3.1);for(let e=1;e<20;e++){let t=Math.PI-e/20*Math.PI;s.lineTo(Math.cos(t)*c,3.1+Math.sin(t)*3.9)}s.lineTo(c,3.1),s.lineTo(c,-4),o.holes.push(s);let l=new q(new xu(o,{depth:1.2,bevelEnabled:!1}),py({map:j,color:i.id===`desert`?0xd89a70:0xffffff,roughness:.9})),u=[];for(let e=0;e<=22;e++){let t=Math.PI-e/22*Math.PI;u.push(new hc(.86,.95,1.5).translate(0,.45,0).rotateZ(Math.atan2(Math.sin(t)/3.9,Math.cos(t)/c)-Math.PI/2).translate(Math.cos(t)*c,3.1+Math.sin(t)*3.9,.6))}let d=new q(dy(u),py({color:0x9a9384,roughness:.85})),f=new q(new hc((c+3)*2+.6,.35,1.7).translate(0,8.75,.6),py({color:9275e3,roughness:.9})),p=new ii;p.add(l,d,f),p.position.set(n.x[a],n.y[a],n.z[a]),p.rotation.y=Math.atan2(n.tx[a],n.tz[a])+(r<0?Math.PI:0),p.traverse(e=>{e.castShadow=e.receiveShadow=!0}),t.add(p)}}(e),function(e){let{scene:t,track:n,terrain:r,map:i}=e,a=lv(41),o=n.hw,s=py({color:0xa9a497,roughness:.75}),c=[];for(let[e,t]of[[n.barL,1],[n.barR,-1]]){let r=-1;for(let a=0;a<=n.n;a++){let s=a<n.n&&!n.zone[a]&&(e[a]===`kerb`||i.kerbs&&!e[a]);s&&r<0&&(r=a),!s&&r>=0&&(a-r>2&&c.push(yy(n,r,a,t,[[o+.25,-.1],[o+.28,.2],[o+.6,.22],[o+.62,-.3]],1,e=>n.y[e]-t*o*n.bank[e])),r=-1)}}if(c.length){s.map=vy(Tv(256,32,e=>{let t=lv(2);for(let n=0;n<4;n++){let r=150+t()*60;e.fillStyle=`rgb(${r|0},${r*.97|0},${r*.9|0})`,e.fillRect(n*64,0,64,32),e.fillStyle=`#2e2b26`,e.fillRect(n*64,0,3,32)}}),.25,1),s.color.set(0xb0aca2);let e=new q(dy(c),s);e.receiveShadow=e.castShadow=!0,t.add(e)}let l=new dd({transparent:!0,depthWrite:!1,uniforms:{t:{value:ty().puff},uT:iy},vertexShader:`attribute vec3 o; attribute vec3 s; varying vec2 u; varying float a; void main(){ u=uv; vec4 mv=viewMatrix*vec4(o,1.); a=s.z*smoothstep(150.,600.,-mv.z); mv.xy+=position.xy*s.xy; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D t; uniform float uT; varying vec2 u; varying float a; void main(){ float q=texture2D(t,u).a*(.5+.5*texture2D(t,u*vec2(.5,.8)+vec2(.2+.05*sin(uT*.02),.1)).a); vec2 e=smoothstep(vec2(0.),vec2(.3),u)*smoothstep(vec2(1.),vec2(.7),u); gl_FragColor=vec4(vec3(`+i.mist.slice(0,3).map(e=>e.toFixed(3)).join(`,`)+`),q*e.x*e.y*a); }`}),u=new op;u.setAttribute(`position`,new K([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),u.setAttribute(`uv`,new K([0,0,1,0,1,1,0,1],2)),u.setIndex([0,1,2,0,2,3]);let d=[],f=[];for(let e=0;e<34;e++){let e=a()*6.283,t=1100+a()*1700,n=Math.cos(e)*t,r=Math.sin(e)*t;d.push(n,60+a()*330,r),f.push(900+a()*1100,110+a()*150,i.mist[3]*(.65+a()*.75))}u.setAttribute(`o`,new hs(new Float32Array(d),3)),u.setAttribute(`s`,new hs(new Float32Array(f),3)),u.instanceCount=34;let p=new q(u,l);if(p.frustumCulled=!1,p.renderOrder=4,t.add(p),i.lake){let n=py({color:0xf2f0ea,side:2,roughness:.6}),r=[];for(let e=0;e<9;e++){let e=new ii,i=new q(new ed(new _l([new U(0,0),new U(3,0),new U(0,9)])),n),o=new q(new td(1,12,6,0,6.3,Math.PI/2,Math.PI/2).scale(1.1,1,3.6),n);i.rotation.y=Math.PI/2,i.position.y=.8,e.add(i,o),e.position.set(-700+a()*1400,.1,-540-a()*300),e.rotation.y=a()*6,t.add(e),r.push(e)}e.updaters.push(()=>r.forEach((e,t)=>e.rotation.z=Math.sin(iy.value*.7+t)*.05))}let m=Tv(256,384,e=>{e.clearRect(0,0,256,384),e.fillStyle=`#c4242a`,e.beginPath(),e.moveTo(128,10),e.lineTo(250,226),e.lineTo(6,226),e.fill(),e.fillStyle=`#f4f2ec`,e.beginPath(),e.moveTo(128,52),e.lineTo(214,206),e.lineTo(42,206),e.fill(),e.strokeStyle=`#111`,e.lineWidth=15,e.beginPath(),e.moveTo(118,194),e.quadraticCurveTo(104,164,128,150),e.quadraticCurveTo(152,136,134,104),e.stroke(),e.fillStyle=`#111`,e.beginPath(),e.moveTo(134,84),e.lineTo(152,112),e.lineTo(116,112),e.fill(),e.fillStyle=`#f4f2ec`,e.fillRect(48,246,160,62),e.fillStyle=`#111`,e.font=`700 44px "Barlow Condensed",sans-serif`,e.textAlign=`center`,e.fillText(`↑ 3 km ↑`,128,292)}),h=[];for(let e=20;e<n.n;e++)if(!n.zone[e]&&Math.abs(n.k[e])>1/130&&Math.abs(n.k[n.wrap(e-1)])<=1/130){let t=n.wrap(e-14),i=-(o+1.5),a=n.x[t]+n.lx[t]*i,s=n.z[t]+n.lz[t]*i;if(n.zone[t])continue;h.push([a,r.ground(a,s,n.query(a,s,t)),s,Math.atan2(n.tx[t],n.tz[t])+Math.PI])}h.length&&e.breakables.addSet(dy([new Tu(1.15,1.72).translate(0,2.1,.04),new vc(.035,.035,2.8,8).translate(0,1.4,0)],!0),[py({map:m,alphaTest:.5,side:2,roughness:.5}),py({color:8225414,metalness:.6,roughness:.5})],h,{r:.16,mass:14})}(e)}(e),t===`desert`&&(o2(e,{n:420,color:0xb0623c,s:[.5,4.5]}),i2(e,[{kind:`cactus`,n:900,tint:[6257212,7177542,5599288],s:[.7,1.4],cl:-.3,near:.75,gap:1},{kind:`bushy`,n:500,tint:[9079370,0x9a8a50],s:[.22,.42],near:.85,cl:-.25}]),a2(e,{tint:[0xc9a55c,0xb8924e],n:260,s:[.5,1.1],w:26,inner:1.5}),function(e,t){let n=new J({color:0xf0efec,roughness:.5}),r=new _l;r.moveTo(-.5,0),r.quadraticCurveTo(-1.4,4,-.2,26),r.lineTo(.2,26),r.quadraticCurveTo(.7,8,.5,0);let i=new xu(r,{depth:.25,bevelEnabled:!1}),a=[];for(let[r,o]of t){let t=new ii;t.position.set(r,e.terrain.height(r,o)-1,o);let s=new q(new vc(1,2,52,14).translate(0,26,0),n),c=new q(new hc(2.6,2.6,6).translate(0,52,.5),n),l=new ii;l.position.set(0,52,4);for(let e=0;e<3;e++){let t=new q(i,n);t.rotation.z=e*6.283/3,l.add(t)}t.add(s,c,l),t.rotation.y=.6,e.scene.add(t),a.push(l)}e.updaters.push(e=>a.forEach((t,n)=>t.rotation.z+=e*(.7+n%3*.1)))}(e,[[-250,60],[-170,-20],[-90,-110],[-10,-190],[70,-280],[900,200],[960,90],[1010,-30]]),c2(e,7)),t===`forest`&&(u2(e,9,{wall:[8016432,9068600],roof:[4078138,6961706],pitch:.42,lit:0xffb45a}),o2(e,{n:380,color:8223344,s:[.4,2.6]}),i2(e,[{kind:`autumn`,n:2100,tint:[0xd9621a,0xe08a1c,0xb93a16,0xe0a828,0xa8481a],s:[.8,1.45]},{kind:`birch`,n:900,tint:[0xe8b82c,0xf0cc48,0xd8982a],s:[.8,1.3]},{kind:`pine`,n:1500,tint:[4875832,5599808,4151858],s:[.8,1.6]},{kind:`big`,n:520,tint:[0xd9701e,0xe0932a,0xc04a1c,0xd8b03a],s:[.7,1.15],near:.98,gap:.2,slope:7},{kind:`bushy`,n:1300,tint:[8223284,0xa8702a,6975536,0xb0562a],s:[.2,.46],near:.98,gap:-2.2,slope:8,cl:-.4}]),a2(e,{tint:[0xa8873c,8354356,0xb0702c],n:850}),c2(e,4)),t===`snow`&&(u2(e,14,{wall:[6964262,8015920],roof:[0xf2f6fc],pitch:.45,lit:0xffb45a},{cluster:[.12,.45,.8]}),o2(e,{n:320,color:7107712,s:[.5,3.2],snow:!0}),i2(e,[{kind:`snowpine`,n:3600,tint:[3955272,4613712,3428415],s:[.6,1.6],cl:-.05},{kind:`snowpine`,n:40,tint:[4613712],s:[.45,.65],near:1,gap:7,cl:-1,slope:9,town:!0,where:e.inTown}]),c2(e,4)),t===`pass`&&(d2(e,60),d2(e,900),d2(e,1350),o2(e,{n:380,color:7693918,s:[.5,3]}),i2(e,[{kind:`cherry`,n:1500,tint:[0xffb0c6,0xff9cba,0xffc6d4],s:[.8,1.35],near:.9},{kind:`pine`,n:2e3,tint:[4873268,5597244,4149808],s:[.7,1.5],slope:4.5},{kind:`bushy`,n:1200,tint:[6254644,8026682,0xd88aa0],s:[.2,.45],near:.98,gap:-2.2,slope:8,cl:-.4},{kind:`cherry`,n:60,tint:[0xffb0c6,0xffc6d4],s:[.65,.85],near:1,gap:7,cl:-1,slope:9,town:!0,where:e.inTown}]),a2(e,{tint:[8358466,9998922,6978104],n:700,w:10}),function(e){let{track:t,terrain:n,scene:r,breakables:i}=e,a=[];for(let e=6;e<t.n;e+=9){if(t.zone[e])continue;let r=e%2?1:-1,i=r*(t.barOff+.7);a.push([t.x[e]+t.lx[e]*i,ly(n,r>0?0:1,e),t.z[e]+t.lz[e]*i,Math.atan2(t.tx[e],t.tz[e])])}let o=dy([dy([new hc(.12,2.6,.12).translate(0,1.1,0),new hc(.5,.08,.5).translate(0,2.92,0)]),new hc(.34,.5,.34).translate(0,2.62,0)],!0);i.addSet(o,[new J({color:2759704}),new J({color:0xffd9a0,emissive:0xff9a3a,emissiveIntensity:3})],a,{r:.15,mass:10})}(e),c2(e,4)),t===`coast`&&(u2(e,55,{wall:[0xf6f3ea,0xfaf7f0,0xf2e2c6,0xf0d8c8],roof:[0xc8623a,0xb8552f,0xd07848],flat:!0,shut:2783416},{cluster:[.06,.2,.55,.62,.78],depth:90}),o2(e,{n:260,color:0xa08c70,s:[.4,3]}),i2(e,[{kind:`palm`,n:1e3,tint:[8036412,9089094,7115318],s:[.75,1.25],near:.92,minH:1.2,maxH:60,cl:-.35},{kind:`bushy`,n:1500,tint:[6062644,7180862,5141552],s:[.5,1.2],minH:7},{kind:`bushy`,n:1100,tint:[7310394,0xd06a8a,5929524,0xe0a03a],s:[.18,.42],near:.98,gap:-2.2,slope:8,cl:-.4,minH:3},{kind:`palm`,n:70,tint:[8036412,9089094],s:[.8,1.05],near:1,gap:7,cl:-1,slope:9,minH:2,town:!0,where:e.inTown}]),a2(e,{tint:[8822852,0x9caa50,7639610],n:800}),function(e){let{scene:t,map:n,terrain:r}=e,i=lv(5),a=new J({color:0xf8f6f0,roughness:.6,side:2}),o=new J({color:0xd23a2a,roughness:.6}),s=[];for(let e=0;e<12;e++){let n=new ii,r=new q(new td(1,16,8,0,6.3,Math.PI/2,Math.PI/2).scale(1.5,1.4,4.6),a),c=new q(new ed(new _l([new U(0,0),new U(3.6,0),new U(0,11)])),e%3?a:o),l=new q(new ed(new _l([new U(0,0),new U(-3,0),new U(0,8.5)])),a);c.rotation.y=l.rotation.y=Math.PI/2,c.position.set(0,1.1,-.1),l.position.set(0,1.1,.2),n.add(r,c,l,new q(new vc(.06,.09,12.4,6).translate(0,6,0),a)),n.position.set(-900+e*160+i()*80,.2,-640-i()*420),n.rotation.y=i()*6,n.scale.setScalar(1+i()),t.add(n),s.push(n)}e.updaters.push(e=>s.forEach((t,n)=>{t.rotation.z=Math.sin(iy.value*.8+n)*.07,t.position.x+=Math.sin(t.rotation.y)*e*1.4,t.position.z+=Math.cos(t.rotation.y)*e*.3}));let c=new ii;c.position.set(150,1,-565);let l=new q(new Cu(17,2).scale(1.2,.38,1),new J({color:8811612,roughness:1,flatShading:!0}));c.add(l);for(let e=0;e<6;e++){let t=new q(new vc(3.4-(e+1)*.25,3.4-e*.25,4.6,24),e%2?o:a);t.position.y=7+e*4.6,c.add(t)}let u=new q(new vc(1.5,1.5,2.6,16),new J({color:0xffeebb,emissive:0xffe2a0,emissiveIntensity:1.5}));u.position.y=34;let d=new q(new yc(2.2,2,20),o);d.position.y=36.3;let f=new q(new vc(2.7,2.7,.3,20),a);f.position.y=32.4,c.add(u,d,f),c.traverse(e=>e.castShadow=!0),t.add(c);let p=[],m=[0xff4a5a,1618136,0xffc233];for(let e=0;e<90;e++){let e=-780+i()*1450,t=-560+i()*200,n=r.height(e,t);n>.8&&n<2.6&&r.roadDist(e,t)>25&&p.push([e,n,t,i()*6])}m.forEach((t,n)=>{let r=p.filter((e,t)=>t%3===n);r.length&&e.breakables.addSet(dy([new yc(1.5,.55,8,1,!0).translate(0,2.2,0),new vc(.03,.03,2.3,5).translate(0,1.1,0)]),new J({color:t,side:2,roughness:.8}),r,{r:.2,mass:4})})}(e),c2(e,6)),t===`lake`){let t=(e,t)=>{let n=Math.sin(e*12.99+t*78.23)*43758.5;return n-Math.floor(n)},n=e=>(n,r)=>r-pv(n)>44||t(n,r)<e;o2(e,{n:700,color:7105124,s:[.5,5]}),i2(e,[{kind:`big`,n:620,tint:[7113780,8363068,0x98a83e,6192692],s:[.75,1.25],near:.97,gap:.2,slope:9,minH:1.2,where:n(.16)},{kind:`autumn`,n:750,tint:[7772728,9087040,0xa8a038,0xb8862c,6720054],s:[.7,1.35],near:.75,slope:6,minH:1.2,where:n(.12)},{kind:`pine`,n:3e3,tint:[4612154,5269822,3953972],s:[.75,1.6],slope:7,near:.45,minH:3,where:n(.02)},{kind:`bushy`,n:1500,tint:[5926960,7241270,8223290,4743216],s:[.22,.5],near:.98,gap:-2.2,slope:9,minH:.8,cl:-.4},{kind:`cypress`,n:90,tint:[3097638,3493932],s:[.75,1.15],near:1,gap:6,slope:7,minH:1.5,cl:-1,town:!0,where:e.inTown}]),a2(e,{tint:[6978612,8356408,5728556],n:900,w:9})}(function(e){let{track:t,terrain:n,scene:r,map:i,breakables:a}=e;lv(i.seed+31);let o=(e,r)=>{e=t.wrap(e);let i=t.x[e]+t.lx[e]*r,a=t.z[e]+t.lz[e]*r;return[i,n.ground(i,a,t.query(i,a,e)),a,Math.atan2(t.tx[e],t.tz[e])]},s=new J({color:5593696,roughness:.6}),c=[[],[]];for(let e=0;e<t.n;e+=6){let n=t.k[e];if(Math.abs(n)>1/(i.id===`city`?85:125)&&!t.zone[e]){let r=-Math.sign(n)*(t.barOff+1.4),i=o(e,r);i[3]+=Math.PI,c[n>0?0:1].push(i)}}c.forEach((e,t)=>{if(!e.length)return;let n=dy([new Tu(1.7,.85).translate(0,1.5,.03),dy([new hc(1.76,.91,.04).translate(0,1.5,0),new hc(.08,1.6,.08).translate(0,.5,-.03)])],!0),r=(e=>Tv(256,128,t=>{t.fillStyle=`#111418`,t.fillRect(0,0,256,128),t.fillStyle=`#ffcf1a`;for(let n=0;n<2;n++){let r=40+n*100;t.beginPath(),e>0?(t.moveTo(r,14),t.lineTo(r+34,14),t.lineTo(r+78,64),t.lineTo(r+34,114),t.lineTo(r,114),t.lineTo(r+44,64)):(t.moveTo(r+78,14),t.lineTo(r+44,14),t.lineTo(r,64),t.lineTo(r+44,114),t.lineTo(r+78,114),t.lineTo(r+34,64)),t.fill()}}))(t?1:-1);a.addSet(n,[new J({map:r,emissive:0xffffff,emissiveMap:r,emissiveIntensity:i.sky.night?1.4:.12,roughness:.6}),s],e,{r:.4,mass:25})});let l=dy([new yc(.17,.62,12).translate(0,.35,0),new hc(.42,.05,.42).translate(0,.025,0)].map(e=>e.toNonIndexed())),u=Tv(8,64,e=>{e.fillStyle=`#ff5a14`,e.fillRect(0,0,8,64),e.fillStyle=`#fff`,e.fillRect(0,20,8,9),e.fillRect(0,36,8,8)}),d=[];for(let e=12;e<t.n;e++){let n=Math.abs(t.k[e]),r=Math.abs(t.k[t.wrap(e-1)]);if(i.id===`city`&&n>1/110&&r<=1/110)for(let n=0;n<6;n++)d.push(o(e-2+n*2,Math.sign(t.k[e])*(t.hw+.55)))}d.length&&a.addSet(l,new J({map:u,roughness:.7}),d,{r:.22,mass:3});let f=[0xb8862e,2054742,9054756,0xd9cba6],p=new _l;p.moveTo(0,.7),p.lineTo(0,4.4),p.quadraticCurveTo(.95,4.5,.95,3.6),p.lineTo(.75,.7),p.lineTo(0,.7),f.forEach((e,n)=>{let r=[];for(let e of[0,Math.floor(t.n*.34),Math.floor(t.n*.67)])for(let a=-9;a<26;a+=3)if((a+9)/3%4===n)for(let n of[-1,1]){let s=o(e+a,n*(t.barOff+1.1));i.sea&&s[1]<3||t.zone[t.wrap(e+a)]===2||i.id!==`city`&&(e||a<0||a>6)||r.push(s)}let c=new J({color:e,side:2,roughness:.8,emissive:e,emissiveIntensity:i.sky.night?.5:.08});a.addSet(dy([new ed(p).toNonIndexed(),new vc(.025,.035,4.5,6).translate(0,2.2,0).toNonIndexed()],!0),[c,s],r,{r:.18,mass:4})}),function(e,t){let{track:n,scene:r,map:i}=e,a=new ii,[o,,s,c]=t(0,0);a.position.set(o,n.y[0],s),a.rotation.y=c;let l=n.barOff+1.5,u=new J({color:1777190,metalness:.6,roughness:.4}),d=new J({color:0xd8a040,emissive:0xd89030,emissiveIntensity:i.sky.night?1.6:.5}),f=Tv(2048,256,e=>{let t=e.createLinearGradient(0,0,2048,0);t.addColorStop(0,`#0f2a2a`),t.addColorStop(.5,`#1c4a46`),t.addColorStop(1,`#0f2a2a`),e.fillStyle=t,e.fillRect(0,0,2048,256),e.fillStyle=`rgba(216,160,64,.22)`;for(let t=0;t<14;t++)e.beginPath(),e.moveTo(t*170,256),e.lineTo(t*170+120,0),e.lineTo(t*170+170,0),e.lineTo(t*170+50,256),e.fill();e.fillStyle=`#fff`,e.font=`italic 800 190px "Barlow Condensed", "Arial Narrow", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`APEX RUSH FESTIVAL`,1024,138)}),p=new J({map:f,emissive:0xffffff,emissiveMap:f,emissiveIntensity:i.sky.night?.9:.15,roughness:.7});for(let e of[-1,1]){for(let[t,n]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]]){let r=new q(new hc(.12,9.5,.12),u);r.position.set(e*l+t,3.9,n),a.add(r)}for(let t=0;t<9;t++){let n=new q(new hc(.95,.07,.95),u);n.position.set(e*l,.2+t,0),a.add(n)}let t=new q(new hc(.3,8.6,.3),d);t.position.set(e*l,4.2,0),a.add(t)}let m=new q(new hc(l*2+1,2.3,.7),u);m.position.y=7.2,a.add(m);for(let e of[-1,1]){let t=new q(new Tu(l*2+.8,2.1),p);t.position.set(0,7.2,e*.37),e<0&&(t.rotation.y=Math.PI),a.add(t)}let h=Tv(256,32,e=>{for(let t=0;t<32;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?`#e8e8e8`:`#101010`,e.fillRect(t*8,n*8,8,8)}),g=new q(new Tu(n.hw*2,1.7),new J({map:h,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));g.rotation.x=-Math.PI/2,g.position.y=.03,g.receiveShadow=!0,a.add(g),a.traverse(e=>{e.isMesh&&e!==g&&(e.castShadow=!0)}),r.add(a)}(e,o)})(e),function(e){let t=e.map.weather;if(!t)return;let n=e.gfx.qName===`low`?.4:1,r=t===`leaves`,i={snow:[4200,34,[1.6,-3.2,.9],.1,0xffffff,.85],petals:[900,40,[1.7,-1.1,.8],.11,0xffb8cc,1],leaves:[420,44,[1.5,-1.3,.5],.17,0xd9691e,1],dust:[700,50,[5,.2,2.5],.07,0xffd9a8,.45],drizzle:[2600,26,[.6,-17,.4],.05,0xa8b8e0,.5]}[t],a=Math.round(i[0]*n*(r?.35:1)),o=lv(1),s=new Float32Array(a*3).map(()=>o()),c=new lo;c.setAttribute(`position`,new ba(s,3));let l=new dd({transparent:!0,depthWrite:!1,uniforms:{uT:iy,cam:{value:new xy},col:{value:new G(r?e.map.lake?0x9a7a2c:0xc06a22:i[4])},H:{value:700}},vertexShader:`uniform float uT,H; uniform vec3 cam; varying float vA; varying float vS; void main(){ float B=${i[1].toFixed(1)}; vec3 v=vec3(${i[2].map(e=>e.toFixed(2)).join(`,`)}); vec3 q=position*B+v*uT*(.7+.6*fract(position.x*37.)); q.xz+=${t===`drizzle`?`0.`:`1.2`}*vec2(sin(uT*1.3+position.y*40.),cos(uT+position.x*50.)); q=mod(q-cam,B)-B*.5; vec4 mv=viewMatrix*vec4(cam+q,1.); float d=-mv.z; vS=position.x*50.+uT*(2.+position.y*4.); vA=smoothstep(B*.5,B*.3,length(q))*smoothstep(2.2,4.5,d); gl_PointSize=clamp(${(i[3]*(r?.5:t===`petals`?.6:1)).toFixed(3)}*H*(.6+position.y*.9)*${t===`drizzle`?`5.`:`1.4`}/max(d,.1),1.,60.); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform vec3 col; varying float vA; varying float vS; void main(){ vec2 c=gl_PointCoord*2.-1.; ${t===`drizzle`?`float a=smoothstep(.09,.0,abs(c.x))*smoothstep(1.,.2,abs(c.y))*.6;`:t===`petals`||t===`leaves`?`float s=sin(vS),q=cos(vS); c=mat2(q,-s,s,q)*c; c.y/=.35+.5*abs(sin(vS*.7)); float a=smoothstep(1.,.8,length(c));`:`float a=smoothstep(1.,.2,length(c));`} if(a*vA<.01) discard; gl_FragColor=vec4(col*${e.map.sky.night?`.8`:`1.`},a*vA*${i[5].toFixed(2)}); }`}),u=new cc(c,l);u.frustumCulled=!1,u.renderOrder=5,e.scene.add(u),e.updaters.push((t,n)=>{l.uniforms.cam.value.copy(n.position),l.uniforms.H.value=e.gfx.rt.height,u.visible=!(e.player&&e.track.zone[e.player.idx]===2)})}(e)}var p2=new W;function m2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;p2.copy(t),p2[r]=0,p2.normalize();let l=.5*o/(o+s),u=1-p2.angleTo(e)/c;return Math.sign(p2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var h2=class e extends hc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=m2(m,c,`z`,`y`,i,n),f[a+1]=1-m2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-m2(m,c,`z`,`y`,i,n),f[a+1]=1-m2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-m2(m,c,`x`,`z`,i,e),f[a+1]=m2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-m2(m,c,`x`,`z`,i,e),f[a+1]=1-m2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-m2(m,c,`x`,`y`,i,e),f[a+1]=1-m2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=m2(m,c,`x`,`y`,i,e),f[a+1]=1-m2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},g2=W,_2=new g2(0,0,-1),v2=Math.PI,y2=`modulepreload`,b2={},x2={},S2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return S2(b2,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?x2[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:y2,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete x2[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(x2[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},w2=new Map,T2=e=>!e.model||!!w2.get(e.model)?.data;function E2(e){if(!e.model)return Promise.resolve();let t=w2.get(e.model);return t||(t={},w2.set(e.model,t),t.wait=(async()=>{let[n,{MeshoptDecoder:r}]=await Promise.all([fetch(`./cars/${e.model}.bin`),C2(()=>import(`./meshopt_decoder.module-DLhvcGxt.js`),[],import.meta.url)]);if(!n.ok)throw Error(`không tải được mẫu xe `+e.name);await r.ready;let i=new Uint8Array(await n.arrayBuffer()),a=new DataView(i.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(i.subarray(4,4+a))),s=([e,t])=>i.subarray(4+a+e,4+a+e+t),c=e=>{let t=new Uint8Array(e.nv*8),n=new Uint8Array(e.nv*4),i=new Uint8Array(e.ni*2);r.decodeGltfBuffer(t,e.nv,8,s(e.p),`ATTRIBUTES`),r.decodeGltfBuffer(n,e.nv,4,s(e.n),`ATTRIBUTES`),r.decodeGltfBuffer(i,e.ni,2,s(e.i),`TRIANGLES`);let a=new Int16Array(t.buffer),c=new Int8Array(n.buffer),l=new Float32Array(e.nv*3),u=new Float32Array(e.nv*3);for(let t=0;t<e.nv;t++)for(let e=0;e<3;e++)l[t*3+e]=a[t*4+e]*o.q,u[t*3+e]=c[t*4+e]/127;return{part:e.part,m:e.m,pos:l,nor:u,ix:new Uint16Array(i.buffer)}};t.data={hi:o.hi.map(c),lo:o.lo.map(c)}})(),t.wait.catch(()=>w2.delete(e.model))),t.wait}var e4=(e,t)=>w2.get(e.model).data[t?`lo`:`hi`].map(e=>{let t=new lo;return t.setAttribute(`position`,new ba(e.pos.slice(),3)),t.setAttribute(`normal`,new ba(e.nor.slice(),3)),t.setIndex(new ba(e.ix,1)),{part:e.part,m:e.m,geo:t}}),t4=[{id:`serpente`,trim:7215642,name:`Serpente V12`,kind:`Siêu xe động cơ giữa`,color:0xd3111f,W:1,zN:2.32,zT:-2.28,zf:1.36,zr:-1.3,rf:.345,rr:.36,roof:1.13,cowl:[.98,.76],roofF:.1,roofR:-.42,cabB:-1.55,nose:.5,hood:.66,deck:.93,tail:.9,belt:.84,fF:.82,fR:.9,bF:.06,bR:.05,wing:`low`,rim:10,light:`slash`,rimC:7632765,cyl:12,idle:950,red:8700,power:588,mass:1480,drive:0,grip:1.12,stats:[9,8,9]},{id:`falchion`,trim:3420716,name:`Falchion V10`,kind:`Siêu xe góc cạnh AWD`,color:0xe8b100,W:1.01,zN:2.24,zT:-2.24,zf:1.32,zr:-1.3,rf:.345,rr:.36,roof:1.12,cowl:[1.1,.74],roofF:.05,roofR:-.4,cabB:-1.6,nose:.46,hood:.64,deck:.92,tail:.92,belt:.83,fF:.8,fR:.89,bF:.045,bR:.045,box:.55,wing:`high`,rim:5,light:`y`,rimC:0xb98a3c,cyl:10,idle:1e3,red:8500,power:470,mass:1420,drive:.42,grip:1.16,stats:[8,10,8]},{id:`monarch`,trim:7031348,name:`Monarch W16`,kind:`Hypercar tốc độ tối đa`,color:1194636,W:1.03,zN:2.28,zT:-2.3,zf:1.36,zr:-1.35,rf:.36,rr:.375,roof:1.2,cowl:[.95,.82],roofF:.12,roofR:-.35,cabB:-1.7,nose:.6,hood:.75,deck:.96,tail:.92,belt:.88,fF:.88,fR:.93,bF:.05,bR:.05,rd:1.2,wing:`low`,rim:14,light:`quad`,rimC:0xc4c8cc,cyl:16,idle:850,red:7100,power:1100,mass:1990,drive:.4,grip:1.08,stats:[10,7,7]},{id:`volta`,trim:0xa9a498,name:`Volta E-1`,kind:`Hypercar điện`,color:0xdfe5ea,W:1,zN:2.3,zT:-2.32,zf:1.42,zr:-1.36,rf:.355,rr:.365,roof:1.14,cowl:[1.16,.78],roofF:.2,roofR:-.5,cabB:-1.85,nose:.52,hood:.69,deck:.94,tail:.95,belt:.85,fF:.83,fR:.9,bF:.05,bR:.04,wing:`none`,rim:7,light:`bar`,rimC:5922406,cyl:0,idle:0,red:16e3,power:900,mass:2050,drive:.45,grip:1.1,stats:[10,7,9]},{id:`kaminari`,trim:4009816,name:`Kaminari RZ`,kind:`Coupe Nhật độ drift`,color:5974998,W:.97,zN:2.24,zT:-2.2,zf:1.4,zr:-1.28,rf:.34,rr:.35,roof:1.25,cowl:[.72,.88],roofF:-.18,roofR:-.72,cabB:-1.72,nose:.62,hood:.83,deck:.96,tail:.98,belt:.92,fF:.88,fR:.93,bF:.035,bR:.05,front:!0,vent:!0,box:.3,wing:`gt`,rim:6,light:`round`,rimC:0xd8dadd,cyl:6,idle:900,red:8e3,power:440,mass:1450,drive:0,grip:1.04,stats:[7,8,10]},{id:`corsaro`,name:`Corsaro 82`,kind:`Siêu xe cổ điển thập niên 80`,color:805432,W:.99,zN:2.2,zT:-2.16,zf:1.3,zr:-1.24,rf:.33,rr:.345,roof:1.15,cowl:[.86,.79],roofF:.02,roofR:-.5,cabB:-1.78,nose:.56,hood:.7,deck:.93,tail:.9,belt:.84,fF:.8,fR:.9,bF:.035,bR:.03,wing:`duck`,rim:5,light:`pop`,rimC:0xb8923c,classic:!0,cyl:8,idle:900,red:7800,power:420,mass:1290,drive:0,grip:1.08,stats:[7,8,9]},{id:`bergwind`,trim:3099202,name:`Bergwind GT`,kind:`Xe đua đường trường`,color:0xf8f6c,W:1.02,zN:2.36,zT:-2.22,zf:1.42,zr:-1.28,rf:.35,rr:.365,roof:1.2,cowl:[.62,.86],roofF:-.24,roofR:-.74,cabB:-1.85,nose:.56,hood:.8,deck:.95,tail:.93,belt:.89,fF:.86,fR:.92,bF:.05,bR:.055,front:!0,vent:!0,wing:`gt`,rim:12,light:`slash`,rimC:6711922,cyl:8,idle:850,red:7400,power:540,mass:1560,drive:0,grip:1.14,stats:[8,9,8]},{id:`maverock`,trim:2763308,name:`Maverock 69`,kind:`Xe cơ bắp Mỹ thập niên 60`,color:0xc8480c,W:.98,zN:2.36,zT:-2.32,zf:1.45,zr:-1.3,rf:.35,rr:.365,roof:1.33,cowl:[.62,.98],roofF:-.14,roofR:-.82,cabB:-1.86,nose:.84,hood:.96,deck:1,tail:.98,belt:.98,fF:.95,fR:1.01,bF:.02,bR:.03,box:.85,front:!0,face:`muscle`,chrome:!0,retro:!0,stripe:855311,white:!0,wing:`duck`,rim:5,light:`duo`,rimC:0x9a9da2,cyl:8,idle:750,red:6500,power:430,mass:1580,drive:0,grip:1.03,stats:[7,6,8]},{id:`aurelio`,trim:8014378,name:`Aurelio 62`,kind:`GT cổ điển thập niên 60`,color:8292496,W:.91,zN:2.24,zT:-2.12,zf:1.32,zr:-1.18,rf:.335,rr:.34,roof:1.23,cowl:[.42,.9],roofF:-.28,roofR:-.72,cabB:-1.92,nose:.6,hood:.84,deck:.9,tail:.8,belt:.86,fF:.86,fR:.93,bF:.075,bR:.05,rd:1.1,front:!0,vent:!0,face:`oval`,chrome:!0,retro:!0,wing:`none`,rim:24,light:`oval`,rimC:0xd6d9dc,cyl:12,idle:850,red:7600,power:330,mass:1120,drive:0,grip:1.05,stats:[6,7,10]},{id:`volpe`,trim:8002588,name:`Volpe RS`,kind:`Hatchback rally AWD`,color:1812425,W:.93,zN:1.98,zT:-1.94,zf:1.27,zr:-1.24,rf:.33,rr:.33,roof:1.43,cowl:[.74,.99],roofF:.02,roofR:-1.42,cabB:-1.86,nose:.76,hood:.93,deck:.99,tail:.97,belt:.95,fF:.92,fR:.97,bF:.02,bR:.02,box:.5,flare:.045,cq:.78,tb:.17,p2:-1.12,front:!0,face:`grille`,wing:`roof`,rim:10,light:`rect`,rimC:0xe4e6e8,cyl:4,idle:950,red:7400,power:330,mass:1290,drive:.5,grip:1.12,stats:[6,9,10]},{id:`regent`,trim:9067060,name:`Regent S8`,kind:`Sedan thể thao 4 cửa`,color:2372687,W:.97,zN:2.44,zT:-2.42,zf:1.5,zr:-1.42,rf:.36,rr:.365,roof:1.42,cowl:[.88,.99],roofF:.16,roofR:-.98,cabB:-1.92,nose:.76,hood:.95,deck:1.07,tail:1.05,belt:.99,fF:.93,fR:1.01,bF:.02,bR:.02,box:.45,cq:.88,p2:-1.2,doors:4,front:!0,face:`grille`,wing:`lip`,rim:14,light:`rect`,rimC:9146262,cyl:8,idle:750,red:7e3,power:460,mass:1880,drive:.4,grip:1.08,stats:[8,8,7]},{id:`grizzly`,trim:5916210,name:`Grizzly X`,kind:`SUV địa hình V8`,color:6253375,W:1,zN:2.2,zT:-2.22,zf:1.42,zr:-1.33,rf:.41,rr:.41,roof:1.88,cowl:[.8,1.2],roofF:.3,roofR:-1.96,cabB:-2.16,nose:1.08,hood:1.17,deck:1.17,tail:1.16,belt:1.16,fF:1.13,fR:1.14,bF:0,bR:0,gnd:.2,box:1,rd:.35,cq:.55,tb:.1,p2:-1.18,doors:4,front:!0,face:`grille`,suv:!0,wing:`none`,rim:6,light:`duo1`,rimC:2829616,cyl:8,idle:700,red:6600,power:440,mass:2250,drive:.5,grip:1.02,stats:[6,7,6]},{id:`titan`,trim:3816512,name:`Titan R`,kind:`Bán tải hiệu năng cao`,color:0x9a1518,W:1.03,zN:2.6,zT:-2.65,zf:1.72,zr:-1.52,rf:.43,rr:.43,roof:1.86,cowl:[1.06,1.2],roofF:.5,roofR:-.66,cabB:-.92,nose:1.08,hood:1.19,deck:1.15,tail:1.15,belt:1.15,fF:1.14,fR:1.13,bF:.01,bR:0,gnd:.2,box:1,rd:.45,cq:.6,tb:.13,flare:.05,bed:!0,front:!0,face:`grille`,suv:!0,wing:`none`,rim:8,light:`rect`,rimC:3356218,cyl:8,idle:700,red:6400,power:520,mass:2380,drive:.45,grip:1.02,stats:[7,6,6]},{id:`zenith`,trim:3159098,name:`Zenith LM`,kind:`Nguyên mẫu đua đường dài`,color:0xe9edf0,W:1.03,zN:2.44,zT:-2.42,zf:1.42,zr:-1.42,rf:.345,rr:.36,roof:1.08,cowl:[1.12,.7],roofF:.2,roofR:-.28,cabB:-1.95,nose:.42,hood:.56,deck:.8,tail:.8,belt:.72,fF:.8,fR:.88,bF:.09,bR:.075,rd:.7,cq:1.05,tb:.3,stripe:0xc8102e,fin:!0,wing:`gt`,rim:10,light:`slash`,rimC:1908514,cyl:6,idle:1100,red:9e3,power:520,mass:1120,drive:.25,grip:1.2,stats:[9,10,8]},{id:`vesper`,model:`vesper`,trim:6168354,name:`Vesper GT`,kind:`Grand tourer hiện đại`,color:4871520,W:1.01,zN:2.4,zT:-2.33,zf:1.47,zr:-1.47,rf:.379,rr:.379,roof:1.35,cowl:[.66,.95],roofF:-.1,roofR:-.82,cabB:-1.96,nose:.66,hood:.93,deck:1.05,tail:1.03,belt:.99,fF:.92,fR:1.02,bF:.02,bR:.02,front:!0,wing:`none`,rim:10,light:`model`,rimC:0xa4a9b0,exh:[[.58,.34],[-.58,.34]],eye:1.115,fit:{wx:[.8386,.8386],hinge:[.97,.63],plate:[.485,`AR 726 VG`],badge:[.8,`VESPER`],pipe:-2.18,mirror:[.09,.4]},cyl:8,idle:800,red:7200,power:480,mass:1560,drive:0,grip:1.12,stats:[8,9,8]},{id:`goblin`,model:`goblin`,trim:2763824,name:`Goblin V12`,kind:`Siêu xe góc cạnh V12`,color:3967516,W:1.06,zN:2.27,zT:-2.27,zf:1.205,zr:-1.4,rf:.345,rr:.365,roof:1.12,cowl:[1,.78],roofF:.32,roofR:-.45,cabB:-1.3,nose:.55,hood:.72,deck:.92,tail:.88,belt:.79,fF:.8,fR:.92,bF:.02,bR:.02,wing:`none`,rim:10,light:`model`,rimC:5593182,exh:[[.245,.63],[-.245,.63]],eye:.93,fit:{wx:[.795,.9],hinge:[.78,1],plate:[.49,`AR 812 GB`],mirror:[.05,.44]},cyl:12,idle:1e3,red:8800,power:610,mass:1470,drive:.3,grip:1.16,stats:[9,9,8]},{id:`kestrel`,model:`kestrel`,trim:6969928,name:`Kestrel S`,kind:`SUV thể thao hiện đại`,color:9274996,W:.97,zN:2.21,zT:-2.3,zf:1.431,zr:-1.453,rf:.356,rr:.356,roof:1.67,cowl:[1.02,1.11],roofF:.16,roofR:-1.65,cabB:-2.05,nose:.98,hood:1.13,deck:1.14,tail:1.1,belt:1.13,fF:1.05,fR:1.08,bF:0,bR:0,front:!0,wing:`none`,rim:10,light:`model`,rimC:11054e3,exh:[[.5,.34],[-.5,.34]],eye:1.4,fit:{wx:[.802,.802],hinge:[1.13,.78],plate:[.78,`AR 455 KS`],badge:[.93,`KESTREL`],mirror:[.1,.45]},cyl:6,idle:750,red:6800,power:400,mass:1820,drive:.45,grip:1.07,stats:[7,8,7]}],n4=[0xd3111f,0xe8b100,1194636,0xdfe5ea,5974998,0xf8f6c,0xf0560e,1052948,1812425,0xe0327c,8292496,805432],r4=W;new r4(0,0,-1);function i4(e){let t=[...e].sort((e,t)=>e[0]-t[0]),n=t.length,r=[],i=[];for(let e=0;e<n-1;e++)r.push((t[e+1][1]-t[e][1])/(t[e+1][0]-t[e][0]));i[0]=r[0],i[n-1]=r[n-2];for(let e=1;e<n-1;e++)i[e]=r[e-1]*r[e]<=0?0:2*r[e-1]*r[e]/(r[e-1]+r[e]);return e=>{if(e<=t[0][0])return t[0][1];if(e>=t[n-1][0])return t[n-1][1];let r=0;for(;e>t[r+1][0];)r++;let a=t[r+1][0]-t[r][0],o=(e-t[r][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*t[r][1]+(c-2*s+o)*a*i[r]+(-2*c+3*s)*t[r+1][1]+(c-s)*a*i[r+1]}}var a4=(e,t,n)=>Math.exp(-(((e-t)/n)**2)),o4=`varying vec3 vO; varying float vD;`;function s4(e,t,n,r){let i=t/2,a=(e,t=36)=>{let n=new wu(e.map(([e,t])=>new U(e,t)),t);return n.rotateZ(-Math.PI/2),n},o=e*.735,s=a([[o-.01,-i*.86],[o+.02,-i*.98],[e*.9,-i],[e*.975,-i*.88],[e,-i*.68],[e,-i*.3],[e-.008,-i*.28],[e-.008,-i*.2],[e,-i*.18],[e,i*.18],[e-.008,i*.2],[e-.008,i*.28],[e,i*.3],[e,i*.68],[e*.975,i*.88],[e*.9,i],[o+.02,i*.98],[o-.01,i*.86]]),c=[a([[o*.93,-i*.8],[o*.9,i*.3],[o*.95,i*.78],[o+.008,i*.92],[o+.014,i*.86]]),a([[0,i*.62],[.035,i*.62],[.06,i*.5],[.068,i*.2]],18)],l=n>20?.0045:n>9?.017:n>6?.026:.036,u=n>20?0:n>=12?.35:.06;for(let e=0;e<n;e++)for(let t of n>20?[-.3,.3]:n===10?[-.13,.13]:n<=6?[-.16,.16]:[0]){let r=e/n*Math.PI*2,a=o*.97,s=[],d=[];for(let e=0;e<=5;e++){let n=e/5,o=Z(.045,a,n),c=r+u*n+t*n,d=l*(1.15-.35*Math.sin(n*3.1)),f=i*(.52+.28*n*n),p=Math.cos(c),m=Math.sin(c);for(let[e,t]of[[-1,-.03],[-.7,0],[.7,0],[1,-.03]])s.push(f+t,o*p-e*d*m,o*m+e*d*p)}for(let e=0;e<5;e++)for(let t=0;t<3;t++){let n=e*4+t;d.push(n,n+4,n+1,n+1,n+4,n+5)}let f=new lo;f.setAttribute(`position`,new K(s,3)),f.setAttribute(`uv`,new K(Array(s.length/3*2).fill(0),2)),f.setIndex(d),f.computeVertexNormals(),c.push(f)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2;c.push(new vc(.008,.008,.014,6).rotateZ(-Math.PI/2).translate(i*.56,Math.cos(t)*.05,Math.sin(t)*.05))}r&&c.push(a([[o+.035,+i],[o+.05,i*1.012],[o+.062,+i]],40));let d=dy([a([[.05,-.012],[o*.8,-.012],[o*.8,.012],[.05,.012]],28),a([[0,-i*.75],[o*.92,-i*.75]],20)]);return dy([s,dy(c),d],!0)}var c4=new uv(7),l4;function u4(e,{color:t=e.color,player:n=!1,low:r=!1}={}){var i,a;let o=function(e){let t=e.rf+.05,n=e.rr+.05,r=e.W,i=(e.zf+e.zr)/2,a=e.box??0,o=e.gnd??0,s=e.rd??1-.4*a,c=Z(.91,.955,a),l=Z(.9,.955,a),u=e.cq??1,d=e.tb??.2,f=e.flare??.022,p=i4([[e.zT,e.tail],[e.zr,e.deck],[e.cabB+.2,e.deck],[e.cowl[0],e.cowl[1]],[e.zf,e.hood],[Z(e.zf,e.zN,.6),Z(e.hood,e.nose,.5)],[e.zN,e.nose]]),m=i4([[e.zT,e.tail-.07],[e.zr,e.fR],[i,e.belt-.06],[e.zf,e.fF],[Z(e.zf,e.zN,.55),Z(e.fF,e.nose,.55)],[e.zN,e.nose-.045]]),h=i4([[e.zT,r*l],[e.zr,r],[i-.1,r*.945],[e.zf,r*.985],[Z(e.zf,e.zN,.5),r*.978],[e.zN,r*l]]),g=t=>s*(.4*ov(e.zf+.3,e.zN,t)**1.5-.3*ov(e.zr-.1,e.zT,t)**1.5),_=i4([[e.zT,.25+o*1.2],[e.zr-.3,.17+o],[i,.135+o],[e.zf,.13+o],[e.zN,.125+o]]),v=(t,n)=>{let r=Math.abs(n),i=m(t),a=p(t);return[n*h(t)*c,a+(i-a)*r**3+(e.bF*a4(t,e.zf,.5)+e.bR*a4(t,e.zr,.55))*a4(r,.76,.2)*1.5*(1-r**8)-.018*a4(r,.42,.18)*a4(t,e.zf,.6),t-g(t)*r**2.6]},y=r=>{let i=_(r);for(let[a,o,s]of[[e.zf,e.rf,t],[e.zr,e.rr,n]]){let e=r-a;Math.abs(e)<s&&(i=Math.max(i,o+Math.sqrt(s*s-e*e)))}return i},b=(t,n,r=1,a=!1)=>{let o=m(t),s=Z(o,a?_(t):y(t),n),l=X((o-s)/(o-_(t)),0,1),u=h(t),d=u*c,p=f*(a4(t,e.zf,.42)+a4(t,e.zr,.46))*ov(0,.3,l),v=d+(u-d)*Math.sin(Math.min(l/.38,1)*Math.PI/2)+p-.045*ov(.45,1,l);return v-=.055*a4(t,i-.05,.62)*a4(l,.52,.2),v+=.014*Math.max(0,1-Math.abs(l-.27)/.1)*ov(e.zN,e.zf,t)*ov(e.zT-.1,e.zr,t),[r*v,s,t-g(t)]},x=(e,t,n)=>(r,i)=>{let a=b(e,r,1,!0),o=Math.abs(i);return[a[0]*i,a[1]+.012*(1-o*o),e+t*n(r)+(a[2]-e-t*n(r))*o**2.6]},S=x(e.zN,1,i4([[0,0],[.12,.05],[.35,.03],[.6,-.03],[.85,.02],[1,.06]])),C=x(e.zT,-1,i4([[0,0],[.1,.035],[.4,-.02],[.65,.03],[1,-.16]])),[w,T]=e.cowl,E=i4([[e.cabB,p(e.cabB)-.01],[Z(e.cabB,e.roofR,.5),Z(e.deck,e.roof,.62)],[e.roofR,e.roof-.018],[Z(e.roofR,e.roofF,.6),e.roof],[e.roofF,e.roof-.025],[Z(e.roofF,w,.5),Z(e.roof,T,.42)],[w+.02,T-.012]]),D=i4([[e.cabB,r*(e.gnd?.8:e.cq<.8?.68:.5)],[Math.max(e.roofR-.2,e.cabB+.1),r*(e.gnd?.82:.76)],[i,r*.835],[e.roofF+.2,r*.82],[w,r*.8]]);return{yc:p,ye:m,w:h,yb:_,bot:y,deck:v,side:b,front:S,rear:C,canopy:(t,n)=>{let r=Math.cos(n),i=Math.max(Math.sin(n),0)**(.82*u),a=D(t)*Math.sign(r)*Math.abs(r)**(.72*u)*(1-d*i),o=X(a/(h(t)*c),-.95,.95),s=t-(e.cq<.7?.12:.34)*ov(e.roofF-.2,w,t)*(a/D(t))**2,l=v(X(s,e.zT,e.zN),o)[1]-.035;return[a,l+Math.max(0,E(t)-l)*i,s]},cw:D,top:E,mid:i,Raf:t,Rar:n}}(e),s=new ii,c=new ii;s.add(c);let l=[],u={},d=e=>u[e]??=(()=>{let t=new ii;return t.name=e,c.add(t),t})(),f={color:t,metalness:e.retro?.1:.5,roughness:.34,envMapIntensity:1.15},p={paint:(i=new pd(r?{...f,roughness:.18,clearcoat:.6}:{...f,clearcoat:1,clearcoatRoughness:.03}),i.customProgramCacheKey=()=>`paint`,i.onBeforeCompile=e=>{e.uniforms.det={value:ty().detail},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aD; ${o4}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position; vD=aD;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${o4} uniform sampler2D det; float dK;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { float n=texture2D(det,vO.zy*vec2(.55,3.3)+vO.x*.4).b, g=texture2D(det,vO.xz*1.3+vO.y).g; float q=vD*1.25+(n-.5)*.9+(g-.5)*.6; dK=smoothstep(.45,.62,q)*step(.02,vD); float bare=smoothstep(.8,1.,q)*dK; diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*min(vD,1.)),mix(vec3(.2,.2,.21),vec3(.42,.42,.44)*(.5+n),bare),dK); diffuseColor.rgb*=mix(.5,1.,smoothstep(.08,.5,vO.y)); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { vec3 fp=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*vO*420.; float fw=max(max(fwidth(fp.x),fwidth(fp.y)),fwidth(fp.z)); vec3 h=fract(sin(floor(fp)*mat3(127.1,311.7,74.7,269.5,183.3,246.1,113.5,271.9,124.6))*43758.545)-.5; normal=normalize(normal+h*.2*(1.-smoothstep(.5,1.6,fw))); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.62,dK);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=1.-dK;
#endif`)},i),mesh:(a=new J({color:723982,roughness:.45,metalness:.4}),a.customProgramCacheKey=()=>`grille`,a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vG=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vG;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec2 p=vG.xy*vec2(34.,34.), q=vec2(1.,1.732), a=mod(p,q)-q*.5, b=mod(p-q*.5,q)-q*.5; vec2 h=abs(dot(a,a)<dot(b,b)?a:b); float d=max(h.x,dot(h,vec2(.5,.866))), w=fwidth(d)+.02, k=smoothstep(.36-w,.36+w,d); k=mix(k,.35,smoothstep(.12,.35,w)); diffuseColor.rgb=mix(vec3(.004),vec3(.09),k); }`)},a),stripe:new pd({color:e.stripe??0xffffff,roughness:.35,clearcoat:1,clearcoatRoughness:.04}),black:new J({color:723982,roughness:.5,metalness:.2,side:2}),carbon:new J({color:1381914,roughness:.3,metalness:.4}),glass:new pd({color:n?659218:329482,roughness:.03,metalness:0,clearcoat:1,transparent:n,opacity:n?.5:1,envMapIntensity:1.5}),lens:new pd({color:855826,roughness:.08,metalness:.5,clearcoat:1}),headL:new J({color:0xffffff,emissive:0xe6f1ff,emissiveIntensity:5}),tail:new J({color:5242884,emissive:0xff0a12,emissiveIntensity:1.6}),rev:new J({color:8947848,emissive:0xffffff,emissiveIntensity:0}),metal:new J({color:0xb8bcc2,metalness:1,roughness:.25}),rim:new J({color:e.rimC,metalness:.85,roughness:.28}),tyre:new J({color:1250069,roughness:.88}),disc:new J({color:4869200,metalness:.9,roughness:.4}),cal:new J({color:t===0xd3111f?0xffc21a:0xd3111f,roughness:.4}),trim:new J({color:2829618,roughness:.95,side:1})};p.amber=new J({color:0xd8780c,emissive:0xff7a10,emissiveIntensity:.7,roughness:.3}),p.white=p.rev,p.headR=p.headL.clone();let m=[],h=(e,t,n,i={})=>{let a=t.attributes.position;t.attributes.normal||t.computeVertexNormals(),t.setAttribute(`aD`,new ba(new Float32Array(a.count),1));let o=new q(t,n);return o.castShadow=i.shadow!==!1&&(!r||n===p.paint),o.receiveShadow=!!i.recv,d(e).add(o),m.push({geo:t,p0:a.array.slice(),n0:t.attributes.normal.array.slice(),part:e,smooth:i.smooth!==!1}),o},g=null,_=e.cowl[0]+.05;if(e.model)_=e.fit.hinge[1],function(){p.inner=new J({color:1645085,roughness:.9}),p.redGlass=new pd({color:5898758,emissive:0xff0a12,emissiveIntensity:1.1,roughness:.12,clearcoat:1}),p.clear=new pd({color:0xffffff,roughness:.02,transparent:!0,opacity:.14,clearcoat:1});let t=[];for(let{part:i,m:a,geo:o}of e4(e,r)){if(i.startsWith(`wheel`)){t.push([i,a,o]);continue}let e=h(i,o,p[a],{recv:a===`paint`,shadow:a===`paint`||i===`chassis`});(a===`glass`||a===`clear`)&&(e.renderOrder=3),n&&a===`paint`&&i===`body`&&d(i).add(new q(o,p.trim))}let i=(e,n)=>t.find(t=>t[0]===e&&t[1]===n)?.[2],a=e=>({g:dy([i(e,`tyre`),i(e,`rim`),i(e,`disc`)??new vc(.17,.17,.02,28).rotateZ(Math.PI/2).deleteAttribute(`uv`).translate(.02,0,0)],!0),cal:i(e,`cal`)});g=[a(`wheel`)],g[1]=t.some(e=>e[0]===`wheelR`)?a(`wheelR`):g[0];let o=e.fit;p.black.roughness=.85;let s=(e,t)=>{let n=0;for(let r of m)if(r.part===`rbump`||r.part===`body`){let i=r.p0;for(let r=0;r<i.length;r+=3)Math.abs(i[r])<t&&Math.abs(i[r+1]-e)<.07&&(n=Math.min(n,i[r+2]))}return n},c=(e,t,n,r,i,a,o={})=>{let c=new J({map:Tv(r,i,a),roughness:.4,...o});return h(`rbump`,new Tu(e,t,4,1).rotateY(Math.PI).translate(0,n,s(n,e/2)-.006),c,{shadow:!1}),c},l=`"Barlow Condensed","Arial Narrow",sans-serif`;if(p.plate=c(.46,.11,o.plate[0],256,64,e=>{e.fillStyle=`#f1f0ea`,e.fillRect(0,0,256,64),e.fillStyle=`#1b3f9c`,e.fillRect(0,0,22,64),e.fillRect(234,0,22,64),e.strokeStyle=`#222`,e.lineWidth=3,e.strokeRect(1,1,254,62),e.fillStyle=`#15171a`,e.font=`700 50px `+l,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(o.plate[1],128,35,200)}),o.badge&&(p.badge=c(.52,.065,o.badge[0],512,64,e=>{e.clearRect(0,0,512,64),e.fillStyle=`#e8eaec`,e.font=`600 46px `+l,e.textAlign=`center`,e.textBaseline=`middle`,e.letterSpacing=`26px`,e.fillText(o.badge[1],269,34)},{transparent:!0,metalness:.4})),o.pipe)for(let[t,n]of e.exh){let e=[new vc(1,1,.16,28,1,!0).rotateX(Math.PI/2).scale(.085,.042,1).translate(t,n,o.pipe),new nd(1,.12,8,32).scale(.085,.042,.08).translate(t,n,o.pipe-.08)];h(`rbump`,dy(e),p.metal,{shadow:!1}),h(`rbump`,new _c(1,24).rotateY(Math.PI).scale(.08,.038,1).translate(t,n,o.pipe+.01),p.black,{shadow:!1})}}();else{let t=[],i=new Map,a={},s=e=>{let n=e.map(e=>Math.round(e*2e3)).join(),r=i.get(n);return r===void 0&&(r=t.length,i.set(n,r),t.push(e)),r},c=(e,t,n,r,i,o)=>{let c=a[e]??=[],l=s(t),u=s(n),d=s(r),f=s(i),p=(e,t,n)=>e!==t&&t!==n&&e!==n&&c.push(e,o?n:t,o?t:n);p(l,u,d),p(l,d,f)},u=new Set,f=r?34:56;for(let t=0;t<=f;t++)u.add(Z(e.zT,e.zN,t/f));for(let[t,n]of[[e.zf,o.Raf],[e.zr,o.Rar]]){for(let e of[...u])Math.abs(e-t)<n+.02&&u.delete(e);for(let e=0;e<=12;e++)u.add(t+Math.cos(e/12*Math.PI)*(n-5e-4));u.add(t-n-5e-4),u.add(t+n+5e-4)}let m=[...u].sort((e,t)=>e-t),g=[0,.14,.28,.42,.55,.65,.74,.82,.9,.96,1],v=[...g.slice(1).map(e=>-e).reverse(),...g],y=r?12:18,b=Z(e.zf,e.zN,.78),x=(t,n)=>(t-e.cabB)/(e.cowl[0]-e.cabB)>.12&&t<e.cowl[0]-.12-(e.cq<.7?.12:.34)*(n/o.cw(t))**2&&Math.abs(n)<o.cw(t)-.07;for(let t=0;t<m.length-1;t++){let n=m[t],r=m[t+1],i=(n+r)/2;for(let t=0;t<v.length-1;t++){let a=v[t],s=v[t+1],l=(a+s)/2,u=o.deck(i,l);x(u[2],u[0])||c(i>b?`fbump`:i>_&&Math.abs(l)<.65?`hood`:i<e.zr-o.Rar-.1?`rbump`:`body`,o.deck(n,a),o.deck(n,s),o.deck(r,s),o.deck(r,a),!0)}for(let t of[-1,1])for(let a=0;a<y;a++){let s=a/y,l=(a+1)/y;c(i>e.zf+o.Raf?`fbump`:i<e.zr-o.Rar?`rbump`:`body`,o.side(n,s,t),o.side(n,l,t),o.side(r,l,t),o.side(r,s,t),t>0)}}for(let e=0;e<y;e++)for(let t=0;t<v.length-1;t++){let n=e/y,r=(e+1)/y;c(`fbump`,o.front(n,v[t]),o.front(n,v[t+1]),o.front(r,v[t+1]),o.front(r,v[t]),!0),c(`rbump`,o.rear(n,v[t]),o.rear(n,v[t+1]),o.rear(r,v[t+1]),o.rear(r,v[t]),!1)}let S=t=>t**(1/Math.min(1,e.cq??1)),C=t=>{let n=ov(e.roofF-.32,e.roofF+.34,t),r=Z(.94,.47,n),i=Z(.09,.075,n)*(e.gnd?1.9:1),a=[0,S(.1),S(.17)];for(let e=1;e<=3;e++)a.push(Z(S(.17),r,e/3));for(let e=0;e<=5;e++)a.push(Z(r+i,Math.PI/2,e/5));return[...a,...a.slice(0,-1).reverse().map(e=>Math.PI-e)]},w=C(0).length,T=r?20:34,E=new Set([e.roofF,e.roofR,e.roofR-.12,o.mid-.36,o.mid-.46,...e.p2?[e.p2,e.p2-.09]:[]]);for(let t=0;t<=T;t++)E.add(Z(e.cabB,e.cowl[0]+.02,t/T));let D=[...E].sort((e,t)=>e-t),O=[],k=[],A=new Map;for(let t=0;t<D.length-1;t++)for(let n=0;n<w-1;n++){let r=D[t],i=D[t+1],a=(r+i)/2,s=C(r),l=C(i),u=Math.min(n,w-2-n),d=[o.canopy(r,s[n]),o.canopy(r,s[n+1]),o.canopy(i,l[n+1]),o.canopy(i,l[n])],f=!1;if(u>=2&&u<=4?f=a>e.roofR-.28&&!(a>o.mid-.46&&a<o.mid-.36)&&!(e.p2&&a>e.p2-.09&&a<e.p2)&&o.top(a)-o.deck(a,.7)[1]>.06:u>=6&&(f=a>e.roofF||a<e.roofR-.12),f){let e=d.map(e=>{let t=e.map(e=>Math.round(e*2e3)).join();return A.has(t)||(A.set(t,O.length/3),O.push(...e)),A.get(t)});e[0]!==e[1]&&e[1]!==e[2]&&k.push(e[0],e[1],e[2]),e[0]!==e[2]&&e[2]!==e[3]&&e[0]!==e[3]&&k.push(e[0],e[2],e[3])}else c(`canopy`,...d,!1)}let j=t.map(()=>new r4),ee=new r4,M=new r4,N=new r4;for(let e in a){let n=a[e];for(let e=0;e<n.length;e+=3){ee.fromArray(t[n[e]]),M.fromArray(t[n[e+1]]).sub(ee),N.fromArray(t[n[e+2]]).sub(ee),M.cross(N);for(let t=0;t<3;t++)j[n[e+t]].add(M)}}let te=e=>{let n=new Map,r=[],i=[],a=[];for(let o of e){if(!n.has(o)){n.set(o,r.length/3),r.push(...t[o]);let e=j[o].clone().normalize();i.push(e.x,e.y,e.z)}a.push(n.get(o))}let o=new lo;return o.setAttribute(`position`,new K(r,3)),o.setAttribute(`normal`,new K(i,3)),o.setIndex(a),o};for(let e in a){let t=te(a[e]);if(h(e,t,p.paint,{recv:!0}),n&&(e===`canopy`||e===`body`)){let n=new q(t,p.trim);d(e).add(n)}}{let e=new lo;e.setAttribute(`position`,new K(O,3)),e.setIndex(k),e.computeVertexNormals();let t=h(`glass`,e,p.glass,{shadow:!1});t.renderOrder=3}let ne={},P=new r4(0,.45,0),F=new r4,re=new r4,I=(e,t,n,r,i=.006,a=6,o=4)=>{let s=[],c=[],l=(e,t)=>{let n=Z(r[0][0],r[1][0],e),i=Z(r[3][0],r[2][0],e),a=Z(r[0][1],r[1][1],e),o=Z(r[3][1],r[2][1],e);return[Z(n,i,t),Z(a,o,t)]},u=0;for(let e=0;e<=a;e++)for(let t=0;t<=o;t++){let[r,c]=l(e/a,t/o),d=new r4(...n(r,c));if(F.set(...n(r+.004,c)).sub(d),re.set(...n(r,c+.004)).sub(d),F.cross(re).normalize(),F.dot(M.copy(d).sub(P))<0&&F.negate(),d.addScaledVector(F,i),s.push(d.x,d.y,d.z),e===1&&t===1){let e=o+1,t=new r4().fromArray(s,0),n=new r4().fromArray(s,e*3),r=new r4().fromArray(s,3);u=n.sub(t).cross(r.sub(t)).dot(F)<0}}for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=n+o+1;u?c.push(n,n+1,r,r,n+1,r+1):c.push(n,r,n+1,n+1,r,r+1)}let d=new lo;d.setAttribute(`position`,new K(s,3)),d.setIndex(c),d.computeVertexNormals(),L(e,t,d)},L=(e,t,n)=>{for(let e in n.attributes)e!==`position`&&e!==`normal`&&n.deleteAttribute(e);((ne[e]??={})[t]??=[]).push(n.index?n.toNonIndexed():n)},R=(e,t,n,r,i,a,o,s,c=0,l=0,u=0)=>L(e,t,new hc(a,o,s,a>.5?8:1,1,s>.5?8:1).applyMatrix4(new tr().makeRotationFromEuler(new dr(c,l,u)).setPosition(n,r,i))),z=t=>Z(e.zf,e.zN,t),ie=e=>{e(1),e(-1)},ae=e.gnd??0,oe=!e.face,se=(e,t,n,r,i,a,o=1,s=.62)=>{let c=t(n,r),l=(e,t)=>(o<0?e.rotateY(Math.PI):e).translate(c[0],c[1],c[2]+o*t);L(e,`black`,l(new vc(i*1.1,i*1.12,.1,26).rotateX(Math.PI/2),-.02)),L(e,`metal`,l(new nd(i,i*.11,8,28),.03)),L(e,`lens`,l(new _c(i*.97,26),.032)),L(e,a,l(new _c(i*s,22),.036))},ce=(e,t,n,r)=>{let i=o.deck(e,t);L(`fbump`,r,new td(n,14,10).translate(i[0],i[1]-n*.25,i[2]))};ie(t=>{let r=e=>e.map(([e,n])=>[e,n*t]),i=t>0?`headL`:`headR`;if(e.light===`pop`){let n=z(.38),a=o.deck(n,.7),s=t*a[0],c=a[1];L(`fbump`,`paintM`,new hc(.36,.03,.3).rotateX(.12).translate(s,c+.125,n-.02)),L(`fbump`,`black`,new hc(.34,.17,.24).translate(s,c+.03,n-.03)),L(`fbump`,i,new vc(.068,.068,.02,20).rotateX(Math.PI/2).translate(s,c+.045,n+.095)),L(`fbump`,`metal`,new nd(.075,.009,8,22).translate(s,c+.045,n+.1)),I(`fbump`,`amber`,o.front,r([[.16,.62],[.26,.62],[.26,.92],[.16,.93]]),.012,2,3);for(let[n,r]of[[e.zf,o.Raf],[e.zr,o.Rar]]){let i=[];for(let a=0;a<=22;a++){let s=-.12+a/22*(Math.PI+.24);i.push(new r4(t*(o.w(n)-.002),(n===e.zf?e.rf:e.rr)+Math.sin(s)*(r+.028),n+Math.cos(s)*(r+.028)))}L(`body`,`paintM`,new rd(new rl(i),30,.024,8))}I(`body`,`black`,(e,n)=>o.side(e,n,t),[[e.zr+o.Rar+.03,.55],[e.zf-o.Raf-.03,.55],[e.zf-o.Raf-.03,.6],[e.zr+o.Rar+.03,.6]],.012,16,1);for(let n=0;n<6;n++)I(`body`,`black`,(e,n)=>o.side(e,n,t),[[e.zr+o.Rar+.06,.12+n*.06],[e.zr+o.Rar+.2,.1+n*.06],[e.zr+o.Rar+.2,.135+n*.06],[e.zr+o.Rar+.06,.155+n*.06]],.011,2,1);for(let[e,n]of[[.56,`amber`],[.81,`white`]]){let r=o.rear(.24,e),i=new r4(...o.rear(.24,e+.02)).sub(new r4(...o.rear(.24,e-.02))),a=Math.atan2(i.z,i.x),s=new tr().makeRotationY(Math.PI-t*a).setPosition(t*r[0],r[1],r[2]),c=(e,t,n)=>L(`rbump`,e,t.translate(0,0,n).applyMatrix4(s));c(`black`,new vc(.118,.122,.05,30).rotateX(Math.PI/2),0),c(`tail`,new nd(.079,.021,10,34),.03),c(`lens`,new _c(.075,26),.029),c(n===`amber`?`amber`:`rev`,new _c(.034,20),.034)}}else if(e.light===`round`){I(`fbump`,`lens`,o.deck,r([[z(.5),.5],[z(.93),.46],[z(.93),.93],[z(.42),.95]]));for(let e of[.6,.8])I(`fbump`,i,o.deck,r([[z(.62),e-.055],[z(.86),e-.055],[z(.86),e+.055],[z(.62),e+.055]]),.014)}else if(e.light===`duo`||e.light===`duo1`){for(let n of e.light===`duo`?[.63,.85]:[.78])se(`fbump`,o.front,e.light===`duo`?.3:.24,t*n,e.light===`duo`?.082:.115,i);I(`fbump`,`amber`,o.front,r(e.suv?[[.42,.66],[.48,.66],[.48,.9],[.42,.9]]:[[.72,.6],[.8,.6],[.8,.82],[.72,.82]]),.016,2,3)}else if(e.light===`oval`){let e=z(.55),n=o.deck(e,.79);L(`fbump`,`paintM`,new td(.125,20,14).scale(1,.95,1.5).translate(t*n[0],n[1]-.075,e-.02)),L(`fbump`,`metal`,new nd(.098,.011,8,28).rotateX(-.2).translate(t*n[0],n[1]-.07,e+.115)),L(`fbump`,`lens`,new td(.095,20,10,0,Math.PI*2,0,1.2).scale(1,.5,1).rotateX(Math.PI/2-.2).translate(t*n[0],n[1]-.07,e+.1)),L(`fbump`,i,new td(.06,16,8,0,Math.PI*2,0,1.2).scale(1,.5,1).rotateX(Math.PI/2-.2).translate(t*n[0],n[1]-.07,e+.128)),se(`fbump`,o.front,.45,t*.74,.04,`amber`)}else if(e.light===`rect`){let n=e.suv?.06:.04,a=e.suv?.3:.24;I(`fbump`,`lens`,o.front,r([[n,.56],[a,.58],[a-.02,.985],[n-.02,.985]]),.01,4,8),I(`fbump`,i,o.front,r([[a-.045,.6],[a-.015,.6],[a-.035,.97],[a-.06,.97]]),.017,1,8);for(let e of[.68,.82]){let r=o.front((n+a)/2-.02,e);L(`fbump`,i,new td(.036,14,10).scale(1,1,.5).translate(t*r[0],r[1],r[2]+.012)),L(`fbump`,`metal`,new nd(.036*1.2,.005,6,20).translate(t*r[0],r[1],r[2]+.02))}}else if(e.light===`bar`)I(`fbump`,`lens`,o.deck,r([[z(.82),0],[z(.98),0],[z(.98),.95],[z(.6),.95]]),.006,6,10),I(`fbump`,i,o.deck,r([[z(.93),.02],[z(.965),.02],[z(.92),.93],[z(.86),.93]]),.013,2,12);else if(e.light===`quad`){I(`fbump`,`lens`,o.front,r([[.03,.5],[.24,.5],[.26,.94],[0,.94]]));for(let e=0;e<4;e++)I(`fbump`,i,o.front,r([[.07,.53+e*.1],[.19,.53+e*.1],[.19,.6+e*.1],[.07,.6+e*.1]]),.014,2,2)}else{I(`fbump`,`lens`,o.deck,r([[z(.55),.62],[z(.96),.5],[z(.97),.8],[z(.3),.93]])),I(`fbump`,i,o.deck,r([[z(.915),.525],[z(.945),.52],[z(.95),.8],[z(.915),.79]]),.013,1,6),I(`fbump`,i,o.deck,r([[z(.92),.775],[z(.945),.8],[z(.36),.918],[z(.36),.9]]),.013,1,8);for(let[e,n]of[[.83,.64],[.72,.72],[.6,.79]])ce(z(e),t*n,.034,i);e.light===`y`&&I(`fbump`,i,o.deck,r([[z(.62),.64],[z(.67),.62],[z(.9),.7],[z(.86),.73]]),.014)}oe&&(I(`fbump`,`mesh`,o.front,r([[.36,.42],[.92,.36],[.92,.9],[.44,.93]]),.008,5,6),I(`fbump`,`carbon`,o.front,r([[.6,.38],[.64,.38],[.64,.91],[.6,.92]]),.02,2,6)),e.front||I(`body`,`mesh`,(e,n)=>o.side(e,n,t),[[o.mid-.5,.2],[e.zr+o.Rar+.05,.07],[e.zr+o.Rar+.04,.5],[o.mid-.46,.46]],.007,6,6);let a=(e,n)=>o.side(e,n,t),s=o.mid+.72,c=o.mid-.42;if(e.vent){let t=e.zf-o.Raf;I(`body`,`black`,a,[[t-.09,.2],[t-.24,.24],[t-.2,.46],[t-.06,.44]],.007,4,4);for(let e of[.27,.35])I(`body`,`metal`,a,[[t-.07,e],[t-.25,e+.02],[t-.24,e+.04],[t-.07,e+.02]],.016,4,1)}for(let t of[e.zf+o.Raf+.02,e.zr-o.Rar-.03])I(`body`,`black`,a,[[t,0],[t+.006,0],[t+.006,.8],[t,.8]],.0025,1,8);let u=n=>{let r=a(n,.2);L(`body`,e.chrome?`metal`:`paintM`,new h2(.024,.024,.17,2,.01).translate(r[0]+t*.014,r[1],n)),I(`body`,`black`,a,[[n-.07,.17],[n+.07,.17],[n+.07,.235],[n-.07,.235]],.003,2,2)};if(u(c+.14),e.doors===4){let t=c-.8;I(`body`,`black`,a,[[t+.12,.02],[t+.127,.02],[e.zr+o.Rar+.04,.45],[e.zr+o.Rar+.033,.45]],.0025,1,6),I(`body`,`black`,a,[[e.zr+o.Rar+.034,.45],[e.zr+o.Rar+.04,.45],[e.zr+o.Rar+.06,.82],[e.zr+o.Rar+.054,.82]],.0025,1,6),I(`body`,`black`,a,[[e.zr+o.Rar+.05,.82],[c,.82],[c,.835],[e.zr+o.Rar+.05,.835]],.0025,6,1),u(t+.46)}I(`fbump`,`amber`,a,[[e.zf+o.Raf+.08,.3],[e.zf+o.Raf+.17,.3],[e.zf+o.Raf+.17,.345],[e.zf+o.Raf+.08,.345]],.006,2,1);{let n=e.roofR-.2,r=e.cowl[0]-.3,i=S(.115),a=S(.17),s=t>0?[i,a]:[Math.PI-i,Math.PI-a];I(`canopy`,e.chrome?`metal`:`black`,o.canopy,[[n,s[0]],[r,s[0]],[r,s[1]],[n,s[1]]],.005,20,1)}if(!n){let n=e.cowl[0],r=t>0?0:.42;I(`body`,`black`,o.canopy,[[n-.1,1.05+r],[n-.085,1.05+r],[n-.2,1.62+r],[n-.212,1.62+r]],.014,2,8)}if(e.suv)for(let[n,r,i]of[[e.zf,o.Raf,e.rf],[e.zr,o.Rar,e.rr]]){let e=[];for(let a=0;a<=22;a++){let s=-.2+a/22*(Math.PI+.4);e.push(new r4(t*(o.w(n)+.012),i+Math.sin(s)*(r+.045),n+Math.cos(s)*(r+.045)))}L(`body`,`black`,new rd(new rl(e),30,.05,8))}if(e.suv&&(R(`skirt`,`black`,t*(e.W+.02),.13+ae,o.mid,.16,.05,e.zf-e.zr-o.Raf-o.Rar-.05),!e.bed)){R(`canopy`,`black`,t*o.cw(o.mid)*.78,e.roof+.045,(e.roofF+e.roofR)/2,.035,.03,e.roofF-e.roofR-.35);for(let n of[.12,.5,.88])R(`canopy`,`black`,t*o.cw(o.mid)*.78,e.roof+.015,Z(e.roofF,e.roofR,n),.03,.05,.05)}if(I(`body`,`black`,a,[[s,.02],[s+.009,.02],[s+.07,.82],[s+.06,.82]],.0025,1,10),I(`body`,`black`,a,[[c,.02],[c+.009,.02],[c+.009,.82],[c,.82]],.0025,1,10),I(`body`,`black`,a,[[c,.82],[s+.06,.82],[s+.06,.835],[c,.835]],.0025,10,1),!e.retro&&!e.suv&&!e.fin&&e.doors!==4){I(`hood`,`black`,o.deck,r([[e.zf-.12,.26],[e.zf+.24,.2],[e.zf+.2,.5],[e.zf-.1,.52]]),.007);for(let t=0;t<3;t++)I(`hood`,`carbon`,o.deck,r([[e.zf-.06+t*.09,.26],[e.zf-.03+t*.09,.26],[e.zf-.03+t*.09,.5],[e.zf-.06+t*.09,.5]]),.018,2,4)}if(I(`body`,`black`,o.deck,r([[_,.652],[b,.652],[b,.662],[_,.662]]),.002,12,1),e.light===`pop`){I(`rbump`,`black`,o.rear,r([[.06,0],[.42,0],[.42,.97],[.06,.97]]),.006,4,12),I(`rbump`,`black`,o.rear,r([[.5,0],[.97,0],[.97,.95],[.52,.99]]),.03,4,10);for(let e=0;e<5;e++)I(`rbump`,`carbon`,o.rear,r([[.6+e*.06,.38],[.625+e*.06,.38],[.625+e*.06,.74],[.6+e*.06,.74]]),.05,1,4);I(`rbump`,`tail`,o.rear,r([[.6,.8],[.76,.8],[.76,.9],[.6,.9]]),.036,1,1)}let d={slash:[[.05,.42],[.15,.38],[.17,.96],[.03,.97]],y:[[.06,.45],[.13,.5],[.2,.95],[.03,.96]],quad:[[.08,0],[.13,0],[.13,.95],[.08,.95]],bar:[[.05,0],[.09,0],[.1,.98],[.04,.98]],round:[[.06,.6],[.2,.6],[.2,.93],[.06,.93]]}[e.light];if(!oe){if(e.face===`muscle`){I(`rbump`,`black`,o.rear,r([[.08,0],[.36,0],[.36,.95],[.08,.95]]),.006,3,10);for(let e of[.5,.65,.8])I(`rbump`,`tail`,o.rear,r([[.12,e],[.32,e],[.32,e+.1],[.12,e+.1]]),.016,2,2)}else if(e.face===`oval`)se(`rbump`,o.rear,.2,t*.7,.058,`tail`,-1,.9),se(`rbump`,o.rear,.2,t*.86,.045,`amber`,-1,.9);else if(e.suv){I(`rbump`,`lens`,o.rear,r([[.05,.85],[.5,.85],[.5,.985],[.05,.985]]),.01,6,2);for(let[e,t,n]of[[.07,.24,`tail`],[.26,.33,`amber`],[.35,.48,`tail`]])I(`rbump`,n,o.rear,r([[e,.87],[t,.87],[t,.97],[e,.97]]),.018,2,2)}else I(`rbump`,`lens`,o.rear,r([[.03,.42],[.24,.5],[.26,.985],[.02,.985]]),.008,4,8),I(`rbump`,`tail`,o.rear,r([[.06,.45],[.085,.45],[.095,.97],[.055,.97]]),.016,1,8),I(`rbump`,`tail`,o.rear,r([[.17,.62],[.215,.62],[.235,.97],[.19,.97]]),.016,1,6),I(`rbump`,`rev`,o.rear,r([[.12,.66],[.15,.66],[.15,.78],[.12,.78]]),.016,1,1);e.chrome||I(`rbump`,`black`,o.rear,r([[e.suv?.66:.72,0],[.97,0],[.98,.86],[e.suv?.66:.76,.97]]),.012,4,8)}if(d&&(I(`rbump`,`lens`,o.rear,r([[.02,0],[.24,0],[.24,.98],[.01,.98]]),.005,3,12),I(`rbump`,`tail`,o.rear,r(d),.013,2,12),I(`rbump`,`black`,o.rear,r([[.3,0],[.92,0],[.98,.84],[.36,.72]]),.008,5,8),I(`rbump`,`rev`,o.rear,r([[.34,.3],[.38,.3],[.38,.44],[.34,.44]]),.013,1,1)),e.cyl)for(let n of e.classic?[.42,.56]:e.cyl>9&&oe?[.13,.28]:[.5]){let r=new vc(.052,.052,.16,20,1,!0).rotateX(Math.PI/2),i=(e.classic||e.front?.27:e.cyl>9?.5:.36)+ae;l.push([t*n,i]);let a=e.zT+(e.front?.13:.03);L(`rbump`,`metal`,r.translate(t*n,i,a-.07)),L(`rbump`,`metal`,new nd(.052,.008,8,20).translate(t*n,i,a-.15)),L(`rbump`,`black`,new _c(.05,16).rotateY(Math.PI).translate(t*n,i,a-.06))}if(oe)for(let n of[.12,.34,.56])R(`rbump`,`carbon`,t*n,.23,e.zT+.2,.014,.12,.3);R(`skirt`,`carbon`,t*(e.W*.95),.125+ae,o.mid,.12,.035,e.zf-e.zr-o.Raf-o.Rar+.02);let f=o.mid+.5,p=t*(o.w(f)*.87),m=`mirror`+(t>0?`L`:`R`),h=o.ye(f)+.105,g=p+t*.17;L(m,`black`,new hc(.17,.018,.05).rotateZ(t*.42).translate(p+t*.05,o.ye(f)+.045,f+.01)),L(m,`paintM`,new h2(.2,.118,.1,4,.045).translate(g,h,f)),L(m,`black`,new h2(.182,.1,.012,3,.006).translate(g,h,f-.049)),L(m,`metal`,new h2(.166,.086,.006,3,.003).translate(g,h,f-.0545))});let le=(e,t,n,r,i=r,a=.01)=>I(`fbump`,e,o.front,[[t,-r],[n,-i],[n,i],[t,r]],a,4,14);if(oe)le(`mesh`,.5,.93,.3,.34,.008);else if(e.face===`muscle`)le(`mesh`,.12,.5,.96,.96),le(`metal`,.1,.12,.97,.97,.024),le(`metal`,.295,.31,.5,.5,.022),le(`black`,.8,.95,.5,.46);else if(e.face===`oval`){let e=o.front(.5,0);L(`fbump`,`mesh`,new _c(1,36).scale(.4,.125,1).translate(0,e[1],e[2]+.022)),L(`fbump`,`black`,new vc(1,1,.12,36,1,!0).rotateX(Math.PI/2).scale(.41,.135,1).translate(0,e[1],e[2]-.03)),L(`fbump`,`metal`,new nd(1,.04,8,48).scale(.41,.135,.35).translate(0,e[1],e[2]+.028))}else if(e.suv){le(`black`,.03,.36,.56,.56),le(`mesh`,.06,.33,.53,.53,.018);for(let t of[.11,.19,.27])le(e.bed?`black`:`metal`,t,t+.018,.53,.53,.032);le(`black`,.52,.98,.98,.94,.035),le(`mesh`,.62,.8,.45,.42,.045);for(let e of[-.7,.7])se(`fbump`,o.front,.7,e,.045,`rev`);le(`metal`,.86,.97,.4,.34,.05)}else{le(`metal`,.1,.5,.5,.38,.008),le(`mesh`,.125,.475,.475,.365,.016),le(`mesh`,.62,.9,.44,.52);for(let e of[1,-1])I(`fbump`,`black`,o.front,[[.5,.68*e],[.86,.6*e],[.86,.9*e],[.46,.93*e]],.009,3,4),I(`fbump`,`metal`,o.front,[[.7,.63*e],[.72,.63*e],[.7,.91*e],[.68,.91*e]],.02,1,4)}if(e.chrome)for(let[t,n,r]of[[o.front,1,`fbump`],[o.rear,-1,`rbump`]]){let i=[];for(let r=0;r<=16;r++){let a=t(e.face===`oval`?.74:.6,r/16*2-1);i.push(new r4(a[0]*1.02,a[1],a[2]+n*.05))}let a=i[8].y;if(L(r,`metal`,new rd(new rl(i),40,.036,10).translate(0,-a,0).scale(1,e.face===`oval`?1:1.5,1).translate(0,a,0)),e.face===`oval`)for(let e of[-.32,.32])L(r,`metal`,new h2(.05,.17,.06,3,.02).translate(e,a,t(.74,.3)[2]+n*.08))}if(e.stripe)for(let t of[-1,1]){let n=(e,n,r,i)=>I(r,`stripe`,o.deck,[[e,.07*t],[n,.07*t],[n,.27*t],[e,.27*t]],.0045,i,3),r=e=>o.canopy(o.mid-.4,e)[0];n(_+.01,b-.005,`hood`,16),n(b,e.zN-.005,`fbump`,8),e.cabB-e.zT>.2&&n(e.zT+.01,e.cabB,`rbump`,6);let i=[.07,.27].map(n=>{let i=Math.PI/2;for(;r(i)<n*e.W&&i>.3;)i-=.01;return t>0?i:Math.PI-i});I(`canopy`,`stripe`,o.canopy,[[e.roofR-.11,i[0]],[e.roofF-.01,i[0]],[e.roofF-.01,i[1]],[e.roofR-.11,i[1]]],.0045,10,3)}if(e.bed){I(`body`,`black`,o.deck,[[e.zT+.12,-.84],[e.cabB-.12,-.84],[e.cabB-.12,.84],[e.zT+.12,.84]],.012,10,10);for(let t=1;t<4;t++){let n=Z(e.zT+.12,e.cabB-.12,t/4);I(`body`,`carbon`,o.deck,[[n,-.84],[n+.02,-.84],[n+.02,.84],[n,.84]],.022,1,10)}let t=e.cabB-.2,n=e.deck,r=e.roof-n-.02;for(let e of[0,-.1])L(`wing`,`black`,new rd(new rl([[-.74,0],[-.7,r*.7],[-.54,r],[0,r],[.54,r],[.7,r*.7],[.74,0]].map(([r,i])=>new r4(r,n+i,t+e-i*.1))),40,.028,8));for(let t of[-.45,-.15,.15,.45])L(`canopy`,`amber`,new h2(.12,.03,.05,2,.01).translate(t,e.roof+.004,e.roofF-.12))}if(e.suv&&!e.bed){let e=o.rear(.42,0),t=e[2]-.11;L(`wing`,`tyreM`,new nd(.29,.1,14,36).translate(.12,e[1]+.2,t)),L(`wing`,`paintM`,new vc(.27,.27,.16,32).rotateX(Math.PI/2).translate(.12,e[1]+.2,t))}if(e.fin){let t=new _l,n=e.roof;t.moveTo(-e.roofR-.1,n-.06),t.quadraticCurveTo(-e.roofR+.5,n+.03,-e.zT-.25,n+.05),t.lineTo(-e.zT-.12,e.tail-.02),t.lineTo(-e.roofR+.3,e.deck-.04),L(`wing`,`paintM`,new xu(t,{depth:.018,bevelEnabled:!1}).rotateY(Math.PI/2).translate(-.009,0,0))}if(e.wing===`roof`){let t=o.cw(e.roofR)*.8;L(`wing`,`paintM`,new h2(t*2,.035,.3,3,.015).rotateX(-.05).translate(0,e.roof-.012,e.roofR-.2)),ie(n=>R(`wing`,`black`,n*t,e.roof-.06,e.roofR-.2,.02,.12,.26))}if(e.wing===`lip`){let t=[];for(let n=0;n<=12;n++){let r=o.deck(e.zT+.05,(n/12*2-1)*.9);t.push(new r4(r[0],r[1]+.012,r[2]))}L(`rbump`,`carbon`,new rd(new rl(t),24,.018,6))}if(!e.chrome&&!e.suv){let t=[];for(let e=0;e<=14;e++){let n=e/14*2-1,r=o.front(1,n);t.push(new U(r[0]*1.03,r[2]+.07))}t.push(new U(t[14].x,e.zf+o.Raf+.02),new U(t[0].x,e.zf+o.Raf+.02)),L(`fbump`,`carbon`,new xu(new _l(t),{depth:.022,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,.125,0))}if(e.classic){let t=e.roofR-.13,n=e.cabB+.16,r=Math.PI-1;for(let e=0;e<9;e++){let i=Z(t,n,e/9),a=Z(t,n,(e+.66)/9);I(`wing`,`black`,o.canopy,[[i,1],[i,r],[a,r],[a,1]],.03,14,1),I(`wing`,`carbon`,(e,t)=>o.canopy(e,t),[[a,1],[a,r],[a-.012,r],[a-.012,1]],.022,14,1)}for(let e of[.97,Math.PI/2-.02,r-.01])I(`wing`,`black`,o.canopy,[[t,e],[n,e],[n,e+.04],[t,e+.04]],.034,14,1)}{let t=Tv(256,64,t=>{t.fillStyle=`#f1f0ea`,t.fillRect(0,0,256,64),t.fillStyle=`#1b3f9c`,t.fillRect(0,0,22,64),t.fillRect(234,0,22,64),t.strokeStyle=`#222`,t.lineWidth=3,t.strokeRect(1,1,254,62),t.fillStyle=`#15171a`,t.font=`700 50px "Barlow Condensed","Arial Narrow",sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`AR `+(137+e.id.length*53+e.cyl*7)+` `+e.id.slice(0,2).toUpperCase(),128,35,200)}),n=e.classic?.66:e.face===`muscle`?.8:e.face===`oval`?.45:e.suv||oe?.8:.45,r=o.rear(n,0);if(h(`rbump`,new Tu(.44,.11,6,2).rotateY(Math.PI).translate(0,r[1],r[2]-.045),p.plate=new J({map:t,roughness:.45}),{shadow:!1}),e.classic){let e=Tv(512,96,e=>{e.clearRect(0,0,512,96),e.fillStyle=`#e6e2d6`,e.font=`600 56px "Barlow Condensed",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.letterSpacing=`14px`,e.fillText(`CORSARO`,256,36),e.fillStyle=`#c99a34`,e.font=`700 32px "Barlow Condensed",sans-serif`,e.letterSpacing=`4px`,e.fillText(`TURBO 82`,256,78)}),t=o.rear(.25,0);h(`rbump`,new Tu(.56,.105,6,2).rotateY(Math.PI).translate(0,t[1],t[2]-.016),p.badge=new J({map:e,transparent:!0,roughness:.4,metalness:.3}),{shadow:!1})}}let ue={low:.09,high:.24,gt:.33}[e.wing];if(e.wing===`duck`){let t=[];for(let n=0;n<=12;n++){let r=n/12*2-1,i=o.deck(e.zT+.06,r*.97);t.push(new r4(i[0],i[1]+.045,i[2]-.03))}L(`rbump`,`paintM`,new rd(new rl(t),30,.032,8))}if(ue){let t=e.W*(e.wing===`low`?.84:.93),n=e.tail+ue,r=e.zT+(e.wing===`low`?.16:.2),i=new _l;i.moveTo(.17,0),i.quadraticCurveTo(.12,.045,-.17,.035),i.lineTo(-.17,.028),i.quadraticCurveTo(.08,0,.17,-.012),L(`wing`,e.wing===`low`?`paintM`:`carbon`,new xu(i,{depth:t*2,steps:10,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(t,n,r)),ie(i=>{e.wing!==`low`&&R(`wing`,`carbon`,i*t,n-.02,r,.014,.2,.4),R(`wing`,`carbon`,i*t*.55,n-ue/2,r+.02,.022,ue,.16,.2)})}let de=e.zN-.55,fe=e.zT+.35;R(`chassis`,`black`,0,.15+ae,(de+fe)/2,1.5,.05,de-fe),R(`chassis`,`black`,0,.36+ae+Math.min(0,e.nose-.58),e.zN-.42,1.25,.34,.3),R(`chassis`,`metal`,0,.42+ae+Math.min(0,e.nose-.58),e.zN-.3,1.1,.1,.07),R(`chassis`,`black`,0,.4+ae,e.zT+.35,1.3,.5,.25),R(`chassis`,`metal`,0,.45+ae,e.zT+.24,1.2,.1,.07),R(`chassis`,`black`,0,.42+ae+Math.min(0,e.hood-.72),e.zf,1.02,.36,1),R(`chassis`,`metal`,0,.61+ae+Math.min(0,e.hood-.72),e.zf+.05,.5,.05,.6),R(`chassis`,`black`,0,.45+ae,e.zr,1,.6,1);for(let[t,n,r]of[[e.zf,e.rf,o.Raf],[e.zr,e.rr,o.Rar]])ie(i=>L(`chassis`,`black`,new vc(r+.004,r+.004,.42,20,1,!0,-Math.PI/2-.35,Math.PI+.7).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(i*(e.W-.255),n,t)));p.paintM=p.paint,p.tyreM=p.tyre;for(let e in ne)for(let t in ne[e])h(e,dy(ne[e][t]),p[t],{shadow:t===`paintM`||e===`wing`||e===`chassis`,smooth:!1})}let v=[],y=e.model&&g,b=y?y[0].g:s4(e.rf,.27,e.rim,e.white),x=y?y[1].g:s4(e.rr,.33,e.rim,e.white),S=y?null:new nd(.175,.035,8,10,1.1).rotateY(Math.PI/2).rotateX(-.55);for(let[t,n]of[[1,1],[1,-1],[0,1],[0,-1]]){let i=t?.27:.33,a=new ii,o=new ii,c=new q(t?b:x,[p.tyre,p.rim,p.disc]);c.castShadow=!r,n<0&&(c.rotation.y=Math.PI),o.add(c);let l=new q(y?y[+!t].cal:S,p.cal);y?(n<0&&(l.scale.x=-1),!t&&y[0]===y[1]&&(l.scale.z=-1)):l.position.x=n*.035,a.add(o,l),a.position.set(n*(y?e.fit.wx[+!t]:e.W-i/2-.015),t?e.rf:e.rr,t?e.zf:e.zr),a.rotation.order=`YXZ`,s.add(a),v.push({h:a,sp:o,x:a.position.x,y:a.position.y,z:a.position.z,r:t?e.rf:e.rr,bend:0,toe:0,s:n,f:t})}e.exh&&l.push(...e.exh),l.length||l.push([.5,.34],[-.5,.34]);let C=[];for(let[e,t]of l)for(let[n,r]of[[.075,1.15],[.04,.6]])C.push(new yc(n,r,12,6,!0).translate(0,r/2,0).rotateX(-Math.PI/2).translate(e,t,0));let w=new q(dy(C),new dd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{k:{value:0},t:{value:0}},vertexShader:`uniform float k,t; varying float d; varying float e; void main(){ d=-position.z; vec3 p=position; float w=.8+.2*sin(t*70.+position.x*40.)+.12*sin(t*131.+d*9.); p.z*=k*w; p.x+=sin(t*55.+d*14.)*.02*d; p.y+=cos(t*47.+d*12.)*.02*d; vec4 mv=modelViewMatrix*vec4(p,1.); vec3 n=normalize(normalMatrix*normal); e=abs(n.z); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float k; varying float d; varying float e; void main(){ float f=clamp(d/1.15,0.,1.); vec3 c=mix(vec3(2.2,3.2,7.),vec3(.35,.9,5.),smoothstep(0.,.45,f)); c=mix(c,vec3(3.5,1.1,.4),smoothstep(.5,1.,f)); gl_FragColor=vec4(c*k*(1.-f)*(.35+.65*e),1.); }`}));w.position.z=e.zT-.14,w.visible=!1,w.renderOrder=7,c.add(w);let T=new q(new Tu(e.W*2+.7,e.zN-e.zT+.8).rotateX(-Math.PI/2),new So({map:l4??=Tv(128,256,e=>{e.clearRect(0,0,128,256),e.filter=`blur(12px)`,e.fillStyle=`rgba(0,0,0,.85)`,e.beginPath(),e.roundRect(24,26,80,204,24),e.fill()},!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));T.position.set(0,.04,(e.zN+e.zT)/2),s.add(T);let E={flame:w,spec:e,root:s,body:c,parts:u,M:p,wheels:v,S:o,def:m,lost:new Set,hood:0,shadowMesh:T,eye:new r4(.35,e.eye??Math.min(e.roof-.158,e.cowl[1]+.3),e.roofF-.24)};return n&&(E.interior=function(e,t){let{spec:n,S:r,body:i}=e,a=!!(n.classic||n.retro),o=new ii;i.add(o);let s=e.eye,c=s.x,l=s.z+.5,u=s.y-.245,d=l+.2,f=u+.085,p=n.belt,m=r.mid,h=n.cowl[0],g=ty().asphaltN,_=e=>new J(e),v=(e,t=.55)=>_({color:e,roughness:t,normalMap:g,normalScale:new U(.3,.3)}),y=a?Tv(512,128,e=>{let t=lv(3);e.fillStyle=`#6e3a1c`,e.fillRect(0,0,512,128);for(let n=0;n<170;n++){let n=t()*128;e.strokeStyle=t()<.5?`rgba(36,14,4,${.08+t()*.3})`:`rgba(190,110,56,${t()*.25})`,e.lineWidth=.6+t()*2.2,e.beginPath(),e.moveTo(0,n),e.bezierCurveTo(150,n+(t()-.5)*16,340,n+(t()-.5)*16,512,n),e.stroke()}}):Tv(128,128,e=>{for(let t=0;t<16;t++)for(let n=0;n<16;n++){let r=(n+t)%4<2,i=e.createLinearGradient(n*8,t*8,r?n*8+8:n*8,r?t*8:t*8+8);i.addColorStop(0,`#15171a`),i.addColorStop(.5,`#3a3e44`),i.addColorStop(1,`#15171a`),e.fillStyle=i,e.fillRect(n*8,t*8,8,8)}});a||(y.wrapS=y.wrapT=er,y.repeat.set(5,1.5));let b=new G(n.color),x=a?v(8344376):v(2829617,.6),S=a?v(5649959):v(n.trim??3816512,.6),C=v(a?2367003:1776928,.85),w=_({color:855310,roughness:.5}),T=new pd({map:y,roughness:.28,clearcoat:.9}),E=_({color:a?0xc9c5bc:0x9aa0a6,metalness:1,roughness:a?.22:.35}),D=_({color:1513498,roughness:1}),O=_({color:a?0xc9a27a:b.clone().lerp(new G(1,1,1),.15),roughness:.8}),k=a?new pd({color:7224612,roughness:.28,clearcoat:1}):v(1513499,.9);t.trim.color.set(a?3942428:2237480);let A=(e,t,n=0,r=0,i=0,a=o)=>{let s=new q(e,t);return s.position.set(n,r,i),s.receiveShadow=!0,a.add(s),s},j=(e,t,n,r=.03,i=3)=>new h2(e,t,n,i,Math.min(r,e/2.01,t/2.01,n/2.01)),ee=(e,t,n,r=o,i=24)=>A(new rd(new rl(e.map(e=>e.isVector3?e:new g2(...e))),i,t,9),n,0,0,0,r),M=(e,t,n,r)=>{let i=[],a=[],o=[];for(let r=0;r<=t;r++)for(let o=0;o<=n;o++)i.push(...e(r/t,o)),a.push(r/t*5,o);for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;o.push(r,i,r+1,r+1,i,i+1)}let s=new lo;return s.setAttribute(`position`,new K(i,3)),s.setAttribute(`uv`,new K(a,2)),s.setIndex(o),s.computeVertexNormals(),r.side=2,A(s,r)};{let e=[],t=n.cabB+.35;for(let n=0;n<=16;n++)e.push(r.canopy(Z(t,h-.01,n/16),.02));for(let t=1;t<26;t++)e.push(r.canopy(h-.01,Z(.02,v2-.02,t/26)));for(let n=16;n>=0;n--)e.push(r.canopy(Z(t,h-.01,n/16),v2-.02));let i=m;M((t,n)=>{let r=t*(e.length-1),a=e[Math.floor(r)],o=e[Math.min(e.length-1,Math.floor(r)+1)],s=e[Math.max(0,Math.floor(r)-1)],c=o[0]-s[0],l=o[2]-s[2],u=Math.hypot(c,l)||1,d=l/u,f=-c/u;d*a[0]+f*(a[2]-i)<0&&(d=-d,f=-f);let p=Math.min(1,Math.max(0,(a[2]-(h-.42))/.12)),m=[.05,0,-.045,Z(-.075,-.16,p),Z(-.08,-.17,p)][n],g=[.03,.046,.042,Z(.02,.012,p),Z(-.03,-.14,p)][n];return[a[0]+d*m,a[1]+g,a[2]+f*m]},e.length-1,4,v(a?3811099:2369066,.85))}let N=h-.12,te=[[d-.02,f-.5],[d-.02,f-.2],[d-.05,f-.13],[d-.1,f-.045],[d-.08,f-.006],[d+.01,f+.008],[Z(d,N,.6),Z(f,r.yc(N),.7)],[N+.05,r.yc(N)+.004]],ne=(e,t,r)=>M((t,r)=>{let[i,a]=te[e+r],o=t*2-1;return[o*.82*Math.min(1,n.W/.97),a-.012*o*o,i-(e+r>4?.26:.06)*o*o]},28,t-e,r);ne(0,2,S),ne(2,5,x),ne(5,7,v(a?2759700:1316119,.95));for(let[e,t]of[[4,.004],[2,-.004]])ee(Array.from({length:17},(n,r)=>{let i=r/8-1,[a,o]=te[e];return[i*.8,o-.012*i*i+t,a-.06*i*i-.004]}),.0016,O,o,60);A(j(.64,.052,.012,.005),T,-.41,f-.165,d-.05),A(j(.56,.15,.03,.02),x,-.42,f-.29,d-.035),A(j(.07,.012,.012,.005),E,-.42,f-.232,d-.055);for(let e of a?[-.13,-.02,-.72,.72]:[-.2,.09,-.7,.71])if(a){A(j(.098,.058,.02,.008),w,e,f-.085,d-.093);for(let t=0;t<4;t++)A(new hc(.085,.004,.012),E,e,f-.105+t*.013,d-.104)}else{A(new nd(.034,.005,10,30),E,e,f-.088,d-.1),A(new vc(.032,.032,.012,24).rotateX(v2/2),w,e,f-.088,d-.094);for(let t=0;t<3;t++){let n=A(new hc(.06,.004,.008),E,e,f-.088,d-.101);n.rotation.z=t*v2/3}A(new vc(.008,.008,.012,14).rotateX(v2/2),O,e,f-.088,d-.104)}let P=document.createElement(`canvas`);P.width=1024,P.height=a?300:256;let F=new dc(P);F.colorSpace=ct,F.anisotropy=8;let re=new So({map:F}),I=new ii,L=(e,t,n)=>{let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setX(e,Z(t,n,r.getX(e)));return e};I.position.set(c,f+(a?.012:.008),d-.13),I.rotation.x=.2,o.add(I);let R=a?.44:.33,z=a?.135:.118;A(j(R+.045,z+.035,.15,.035,5),x,0,0,.078,I),A(j(R+.012,z+.012,.012,.02,4),w,0,0,.002,I);let ie=A(a?new Tu(R-.012,z-.004):L(new Tu(R-.012,z-.004),0,.625),re,0,0,-.0052,I);if(ie.rotation.y=v2,M((e,t)=>{let n=e*2-1,r=(R+.05)/2,i=Math.abs(n)**3;return[c+n*r,I.position.y+z/2+.03-.018*i-[.012,0,.004,.02][t],I.position.z+[-.035,-.03,.03,.13][t]]},20,3,x),!a){let e=new ii;e.position.set(-.055,f-.005,d-.125),e.rotation.set(.16,.16,0,`YXZ`),o.add(e),A(j(.262,.166,.014,.008),w,0,0,0,e),A(L(new Tu(.246,.15),.625,1),re,0,0,-.0078,e).rotation.y=v2}A(j(.25,.26,1.15,.03),S,0,f-.47,d-.62),A(j(.2,.02,.62,.008),T,0,f-.335,d-.46);let ae=new ii;if(o.add(ae),a){let e=A(j(.19,.085,.03,.008),w,0,f-.2,d-.055);e.rotation.x=.1;for(let e of[-.07,.07])A(new vc(.015,.017,.025,18).rotateX(v2/2),E,e,f-.2,d-.08);A(new Tu(.085,.022).rotateY(v2),new So({color:0xa8641c}),0,f-.19,d-.072);for(let e=0;e<5;e++)A(new hc(.012,.008,.01),E,-.036+e*.018,f-.222,d-.074);ae.position.set(0,f-.325,d-.36),A(new vc(.018,.055,.07,14),C,0,.03,0,ae),A(new vc(.0065,.0065,.12,10),E,0,.11,0,ae),A(new td(.029,20,14),k,0,.18,0,ae),A(new _c(.014,16).rotateX(-v2/2),E,0,.2095,0,ae)}else{let e=A(j(.21,.12,.02,.01),T,0,f-.2,d-.045);e.rotation.x=.25;for(let e=0;e<6;e++){let t=A(j(.024,.016,.012,.004),w,-.075+e*.03,f-.18,d-.064);t.rotation.x=.25}A(new vc(.021,.021,.016,24).rotateX(v2/2),_({color:0xa01414,emissive:5243908,roughness:.4}),0,f-.222,d-.068),A(new nd(.023,.003,8,28),E,0,f-.222,d-.074),ae.position.set(0,f-.32,d-.36),A(j(.05,.035,.09,.014),w,0,.012,0,ae),A(j(.036,.03,.06,.013),E,0,.038,.004,ae);for(let e of[-.055,.055])A(new vc(.019,.021,.016,24),E,e,f-.322,d-.52)}ee([[.085,f-.31,d-.8],[.085,f-.29,d-.68],[.085,f-.24,d-.56]],.013,x),A(j(.2,.05,.34,.025,4),x,0,f-.32,d-.98);for(let e of[1,-1]){let t=new ii;t.position.set(e*.775*Math.min(1,(n.W-.03)/.94),0,m+.12),o.add(t),A(j(.09,.075,1.42,.032),x,0,p-.07,0,t),A(j(.04,.2,1.36,.015),S,.004*e,p-.185,0,t),A(j(.022,.06,1.2,.006),T,-e*.02,p-.155,.02,t);for(let n of[.122,.188])A(new hc(.01,.004,1.2),E,-e*.03,p-n,.02,t);A(j(.035,.32,1.34,.012),C,0,p-.41,0,t),A(j(.1,.06,.62,.028),x,-e*.035,p-.31,-.06,t),ee([[e*-.05,p-.3,.24],[e*-.075,p-.25,.3],[e*-.07,p-.18,.35]],.014,x,t),A(j(.012,.04,.13,.01),w,-e*.032,p-.152,.42,t),A(j(.014,.014,.095,.006),E,-e*.042,p-.152,.41,t),A(new vc(.075,.075,.014,28).rotateZ(v2/2),w,-e*.022,p-.43,.42,t),A(new nd(.077,.006,8,32).rotateY(v2/2),E,-e*.028,p-.43,.42,t),A(j(.05,.012,.1,.005),w,-e*.05,p-.275,.12,t);for(let n of[-.02,.02])A(j(.02,.008,.025,.003),E,-e*.05,p-.267,.12+n,t);A(j(.05,.13,.75,.02),S,-e*.012,p-.51,-.12,t),ee([[-e*.046,p-.062,-.68],[-e*.046,p-.062,0],[-e*.046,p-.062,.68]],.0014,O,t)}e.seatHide=[];let oe=a?x:S;for(let t of[1,-1]){let n=new ii;n.position.set(t*c,Math.max(0,s.y-1.09),s.z-.12),o.add(n),A(j(.36,.13,.5,.05,4),C,0,.36,.2,n);for(let e of[-1,1]){let t=A(j(.105,.17,.52,.05,4),oe,e*.205,.385,.2,n);t.rotation.z=e*.12}A(j(.4,.09,.12,.045,4),oe,0,.385,.45,n);let r=new ii;r.position.set(0,.42,-.06),r.rotation.x=-.27,r.scale.y=.79,n.add(r),A(j(.34,.5,.11,.05,4),C,0,.26,-.04,r);for(let e of[-1,1]){let t=A(j(.11,.56,.17,.055,4),oe,e*.2,.27,-.01,r);t.rotation.y=e*.25}A(j(.33,.14,.13,.05,4),oe,0,.55,-.045,r),A(j(.44,.62,.04,.02),S,0,.3,-.115,r),A(j(.25,.15,.08,.04,4),oe,0,.71,-.06,r);for(let e=0;e<4;e++)A(new hc(.3,.003,.004),O,0,.12+e*.1,.0165,r),A(new hc(.31,.003,.004),O,0,.4265,.05+e*.1,n);t>0&&e.seatHide.push(r)}A(new hc(1.5,.03,2),D,0,.2,m+.1),A(new hc(1.5,.5,.03),D,0,.42,s.z-.46);{let e=A(new hc(.46,.012,.5),w,c,.222,d-.3);e.rotation.x=.03}for(let[e,t]of a?[[c-.13,.055],[c,.07],[c+.12,.07]]:[[c-.1,.055],[c+.03,.085]]){let n=A(j(t,.11,.012,.008),E,e,.38,d+.06);n.rotation.x=-.5;for(let e=0;e<4;e++)A(new hc(t*.85,.007,.004),w,0,-.036+e*.024,-.008,n)}let se=new ii;se.position.set(c,u,l),se.rotation.x=.36,o.add(se),A(new vc(.034,.042,.2,18).rotateX(v2/2),w,0,0,.12,se);for(let e of[1,-1]){let t=A(j(.12,.016,.014,.006),w,e*.095,.02,.085,se);t.rotation.z=e*.2}let ce=new ii;se.add(ce);let le=.172,ue=[],de=_({color:a?0xb9b5ab:4869716,metalness:.95,roughness:.34}),fe=(e,t,n,r,i,a)=>{let o=new _l([[.03,-n],[t,-r],[t,r],[.03,n]].map(([e,t])=>new U(e,t)));for(let[e,t]of i){let n=new gl;n.absarc(e,0,t,0,v2*2,!0),o.holes.push(n)}let s=A(new xu(o,{depth:.005,bevelEnabled:!0,bevelSize:.0014,bevelThickness:.0014,bevelSegments:2,curveSegments:12}).translate(0,0,.004),a,0,0,0,ce);return s.rotation.z=e,s};if(a){A(new nd(le,.0125,14,72),k,0,0,0,ce),A(new nd(le,.0033,6,72),E,0,0,.0115,ce);for(let e of[0,v2,-v2/2])fe(e,.16799999999999998,.021,.015,[[.066,.0092],[.095,.0084],[.122,.0076]],de),A(j(.024,.046,.022,.008),k,Math.cos(e)*.15999999999999998,Math.sin(e)*.15999999999999998,.003,ce).rotation.z=e;A(new vc(.044,.046,.018,32).rotateX(v2/2),de,0,0,.002,ce),A(new vc(.03,.033,.018,32).rotateX(v2/2),w,0,0,-.01,ce);for(let e=0;e<6;e++)A(new vc(.003,.003,.004,8).rotateX(v2/2),E,Math.cos(e/6*2*v2+.5)*.038,Math.sin(e/6*2*v2+.5)*.038,-.008,ce)}else{let e=e=>{let t=Math.cos(e),n=Math.sin(e),r=1/(Math.abs(t)**2.5+Math.abs(n)**2.5)**.4;return new g2(t*r*le,Math.max(n*r*le*.92,-.172*.74),0)},t=(t,n,r,i,a=24)=>ee(Array.from({length:a+1},(r,i)=>e(Z(t,n,i/a))),r,i,ce,a*3);A(new rd(new rl(Array.from({length:72},(t,n)=>e(n/72*v2*2)),!0),140,.0142,12,!0),k,0,0,0,ce),t(-.55,.62,.0162,C),t(v2-.62,v2+.55,.0162,C),t(v2/2-.42,v2/2+.42,.0148,T),t(v2/2-.035,v2/2+.035,.0156,O,4);for(let e of[1,-1]){fe(e>0?-.06:v2+.06,.15999999999999998,.024,.016,[],de),A(j(.046,.034,.012,.006),w,e*.083,0,-.003,ce);for(let[t,n,r]of[[-.011,.007,0],[.011,.007,1],[0,-.009,0]])A(new vc(.0042,.0042,.004,12).rotateX(v2/2),r?O:E,e*.083+t,n,-.0105,ce);let t=A(j(.026,.1,.005,.004),T,e*.128,.03,.042,ce);t.rotation.z=-e*.12}fe(-v2/2,le*.74-.008,.02,.028,[[.085,.012]],de),A(j(.098,.088,.034,.03,5),C,0,-.004,0,ce),A(new nd(.021,.0017,8,30),E,0,0,-.0178,ce);for(let e=0;e<9;e++)ue.push(A(j(.0085,.0045,.004,.0015),new So({color:1118481}),(4-e)*.0112,.047,-.0145,ce))}{let e=A(new Eu(a?.0105:.0085,a?.0145:.0118,3),_({color:0xd8a53a,metalness:.9,roughness:.3,side:2}),0,.001,a?-.0198:-.0182,ce);e.rotation.z=-v2/2}let pe=v(a?4860954:1710878,.75),me=_({color:a?2830646:2105894,roughness:.95,normalMap:g,normalScale:new U(.6,.6)}),he=[];for(let e of[-1,1]){let t=new ii;t.position.set(e*le*.985,.018,0),t.rotation.z=-e*.12,ce.add(t),A(j(.052,.09,.036,.017,5),pe,e*.014,-.004,.02,t);for(let n=0;n<4;n++){let r=A(new gc(.0094,.022,6,12).scale(1.05,1,.8),pe,-e*.003,.027-n*.0176,-.0145,t);r.rotation.z=v2/2+e*.08,A(new gc(.0092,.024,6,12),pe,e*.0235,.027-n*.0176,0,t).rotation.set(v2/2,0,0)}let n=A(new gc(.0102,.03,6,12),pe,-e*.014,.042,-.004,t);n.rotation.z=e*.85,A(new vc(.0275,.0295,.022,18),C,e*.016,-.058,.022,t);let r=A(new vc(.027,.043,1,16).translate(0,-.5,0).rotateX(v2/2),me);he.push({arm:r,h:t,w:new W(e*.016,-.05,.022),sh:new g2(c+e*.17,u-.48,s.z+.1)})}let ge=new ii;ge.position.set(0,s.y+(n.fit?.mirror[0]??.068),s.z+(n.fit?.mirror[1]??.52)),o.add(ge),A(j(.215,.06,.022,.016,4),w,0,0,.012,ge),A(new vc(.006,.006,.06,8),w,0,.045,.02,ge).visible=!n.model;let _e=new So({color:5003878}),ve=A(j(.198,.045,.002,.001),w,0,0,.001,ge);ve.visible=!1;let ye=A(new Tu(.198,.045),_e,0,0,0,ge);ye.rotation.y=v2;{let e=ye.geometry.attributes.uv;for(let t=0;t<e.count;t++)e.setX(t,1-e.getX(t))}ge.rotation.y=-.3;let be=[],xe=[],Se=[];for(let e=0;e<=14;e++)for(let t=0;t<=8;t++){let i=r.canopy(Z(n.roofF+.02,n.cowl[0]-.02,t/8),Z(.66,v2-.66,e/14));be.push(i[0]*.985,i[1]-.008,i[2]-.008),xe.push(e/14,1-t/8)}for(let e=0;e<14;e++)for(let t=0;t<8;t++){let n=e*9+t;Se.push(n,n+1,n+9,n+1,n+10,n+9)}let Ce=new lo;Ce.setAttribute(`position`,new K(be,3)),Ce.setAttribute(`uv`,new K(xe,2)),Ce.setIndex(Se);let we=new q(Ce,new So({map:ty().crackGlass,transparent:!0,opacity:.6,side:2,depthWrite:!1}));we.visible=!1,we.renderOrder=4,o.add(we);let Te=new tp(a?0xffd2a0:0xdfe8ff,0,1.9,1.4);Te.position.set(c*.5,s.y+.03,d-.42),o.add(Te);let Ee=`"Barlow","Arial Narrow",sans-serif`,et=[[92,150,66],[312,150,128],[646,150,128],[912,150,88]],tt=v2*.75,nt=v2*2.25,rt=document.createElement(`canvas`);rt.width=1024,rt.height=300;let it=()=>{let e=rt.getContext(`2d`);e.fillStyle=`#0b0b0c`,e.fillRect(0,0,1024,300),et.forEach(([t,r,i],a)=>{let o=e.createRadialGradient(t,r-i*.3,4,t,r,i);o.addColorStop(0,`#26262a`),o.addColorStop(1,`#0d0d0f`),e.fillStyle=o,e.beginPath(),e.arc(t,r,i,0,7),e.fill(),e.lineWidth=7;let s=e.createLinearGradient(t-i,r-i,t+i,r+i);s.addColorStop(0,`#f2eee4`),s.addColorStop(.5,`#6d6a63`),s.addColorStop(1,`#dcd7ca`),e.strokeStyle=s,e.stroke();let c=[8,34,n.red/250,8][a]|0,l=[4,4,4,4][a];for(let n=0;n<=c;n++){let o=tt+(nt-tt)*n/c,s=n%l===0,u=a===2&&n/c>.87;e.strokeStyle=u?`#ff4a2a`:`#efe9da`,e.lineWidth=s?4:2,e.beginPath(),e.moveTo(t+Math.cos(o)*(i-9),r+Math.sin(o)*(i-9)),e.lineTo(t+Math.cos(o)*(i-(s?24:17)),r+Math.sin(o)*(i-(s?24:17))),e.stroke(),s&&i>100&&(e.fillStyle=u?`#ff4a2a`:`#efe9da`,e.font=`600 21px ${Ee}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(a===1?n*10:n/4,t+Math.cos(o)*(i-41),r+Math.sin(o)*(i-41)))}e.fillStyle=`#b9b2a2`,e.font=`500 ${i>100?17:14}px ${Ee}`,e.textAlign=`center`,e.fillText([`NƯỚC`,`km/h`,`x1000`,`XĂNG`][a],t,r+(i>100?-34:i*.42))})};a&&(it(),document.fonts?.load(`600 21px "Barlow"`).then(it));let B=new g2,at=new g2,ot=0,st=`"Barlow Condensed","Arial Narrow",sans-serif`,V=(e,t)=>{e.drawImage(rt,0,0);let n=(t,n,r=`#ff5a2a`)=>{let[i,a,o]=et[t],s=tt+(nt-tt)*X(n,0,1.02);e.strokeStyle=r,e.lineWidth=o>100?6:4,e.lineCap=`round`,e.beginPath(),e.moveTo(i-Math.cos(s)*o*.16,a-Math.sin(s)*o*.16),e.lineTo(i+Math.cos(s)*o*.8,a+Math.sin(s)*o*.8),e.stroke(),e.fillStyle=`#1a1a1c`,e.beginPath(),e.arc(i,a,o*.12,0,7),e.fill()};e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#f4efe2`,e.font=`600 38px ${Ee}`,e.fillText(Math.round(t.kmh),et[1][0],214),e.font=`600 46px ${Ee}`,e.fillText(t.gear,et[2][0],214),n(0,.42+t.dmg*.55),n(1,t.kmh/340),n(2,t.rpm),n(3,t.nos??.78)},lt=(e,t)=>{let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,`#0a0e13`),n.addColorStop(1,`#04060a`),e.fillStyle=n,e.fillRect(0,0,1024,256),e.textAlign=`center`,e.textBaseline=`middle`;for(let n=0;n<48;n++){let r=n/48,i=40-Math.sin(r*v2)*14;e.fillStyle=r<t.rpm?r>.87?`#ff3b30`:r>.72?`#f0c45a`:`#dfeaf2`:`#1a222b`,e.fillRect(20+n*12.5,i,9,30)}e.fillStyle=`#fff`,e.font=`700 128px ${st}`,e.fillText(t.gear,320,150),e.font=`600 84px ${st}`,e.fillText(Math.round(t.kmh),128,140),e.font=`500 26px ${st}`,e.fillStyle=`#8b9cab`,e.fillText(`km/h`,128,200),e.fillText(`VÒNG `+t.lap,520,112),e.fillStyle=`#e8eef2`,e.font=`600 46px ${st}`,e.fillText(t.time,520,158),e.fillStyle=`#1a222b`,e.fillRect(430,196,180,12),e.fillStyle=`#3fc1ff`,e.fillRect(430,196,180*(t.nos??0),12),e.fillStyle=`#0a1016`,e.fillRect(640,0,384,256),e.strokeStyle=`#223040`,e.lineWidth=2,e.strokeRect(652,12,360,232),e.fillStyle=`#8b9cab`,e.font=`500 28px ${st}`,e.fillText(`VỊ TRÍ`,740,58),e.fillText(`THÂN XE`,920,58),e.fillStyle=`#fff`,e.font=`700 104px ${st}`,e.fillText(t.pos,740,138),e.fillStyle=t.dmg>.6?`#ff4a3a`:t.dmg>.25?`#f0c45a`:`#5fd39a`,e.font=`700 68px ${st}`,e.fillText(Math.round((1-t.dmg)*100)+`%`,920,138),e.fillRect(844,200,152*(1-t.dmg),8)};return{g:o,wh:ce,crack:we,tex:F,lamp:Te,mirror:_e,arms:he,classic:a,mats:[y],update(e){ce.rotation.z=-e.steer*2.1,a&&(ae.rotation.z=Math.sin((+e.gear||0)*2.1)*.12,ae.rotation.x=-.12+((+e.gear||0)%2?.13:-.1)),o.updateWorldMatrix(!0,!1);for(let e of he)e.h.updateWorldMatrix(!0,!1),B.copy(e.w).applyMatrix4(e.h.matrixWorld),o.worldToLocal(B),e.arm.position.copy(B),at.copy(e.sh),e.arm.scale.set(1,1,B.distanceTo(at)),e.arm.quaternion.setFromUnitVectors(_2,at.sub(B).normalize());ue.forEach((t,n)=>t.material.color.set(e.rpm>.55+n*.047?n<3?2293589:n<6?0xffc400:0xff2020:789516)),ot++%2||((a?V:lt)(P.getContext(`2d`),e),F.needsUpdate=!0)}}}(E,p)),E.lights=(e,t,n)=>{p.headL.color.setScalar(E.lost.has(`headL`)?.03:1),p.headR.color.setScalar(E.lost.has(`headR`)?.03:1),p.tail.emissiveIntensity=e?6:n?2:.7,p.rev.emissiveIntensity=t?4:0,p.headL.emissiveIntensity=E.lost.has(`headL`)?0:n?11:4,p.headR.emissiveIntensity=E.lost.has(`headR`)?0:n?11:4},E.setFlame=(e,t)=>{w.visible=e>.03,w.material.uniforms.k.value=e,w.material.uniforms.t.value=t},E.dent=(e,t,n)=>{let r=X(.38+n*.032,.4,1.15),i=X((n-1.5)*.017,0,.36);if(!(i<=0)){for(let a of m){if(a.part===`chassis`||E.lost.has(a.part))continue;let o=a.geo.attributes.position,s=o.array,c=a.geo.attributes.aD.array,l=a.p0,u=!1;for(let a=0;a<s.length;a+=3){let o=s[a]-e.x,d=(s[a+1]-e.y)*.8,f=s[a+2]-e.z,p=(o*o+d*d+f*f)/(r*r);if(p>=1)continue;let m=(1-p)**1.5,h=c4.get(l[a]*5.3+l[a+1]*7,l[a+2]*5.3),g=c4.get(l[a+2]*13+5,l[a+1]*13+l[a]*9),_=i*m*(.75+.75*h),v=s[a]+t.x*_+g*i*m*.22,y=s[a+1]+t.y*_+(h*.3-.12)*i*m,b=s[a+2]+t.z*_+h*i*m*.22,x=v-l[a],S=y-l[a+1],C=b-l[a+2],w=Math.hypot(x,S,C);w>.46&&(v=l[a]+x*.46/w,y=l[a+1]+S*.46/w,b=l[a+2]+C*.46/w),s[a]=v,s[a+1]=y,s[a+2]=b,c[a/3]=Math.min(1.3,c[a/3]+m*X(n/11,.12,.9)),u=!0}u&&(o.needsUpdate=!0,a.geo.attributes.aD.needsUpdate=!0,a.geo.computeVertexNormals(),a.geo.computeBoundingSphere())}for(let r of v)Math.hypot(r.x-e.x,r.z-e.z)<.75&&n>7&&(r.bend=X(r.bend+(n-6)*.006,0,.2),r.toe=X(r.toe+(n-6)*.004*(t.x>0?1:-1),-.14,.14))}},E.scrape=(e,t=.5,n=.05)=>{for(let r of m){if(r.part===`chassis`)continue;let i=r.geo.attributes.position.array,a=r.geo.attributes.aD.array,o=!1;for(let r=0;r<i.length;r+=3){let s=i[r]-e.x,c=(i[r+1]-e.y)*2,l=(i[r+2]-e.z)*.5,u=s*s+c*c+l*l;u<t*t&&a[r/3]<.75&&(a[r/3]+=n*(1-u/(t*t)),o=!0)}o&&(r.geo.attributes.aD.needsUpdate=!0)}},E.lose=e=>{if(E.lost.has(e)||!u[e])return null;E.lost.add(e),u[e].visible=!1;let t=new ii;new ta().setFromObject(u[e]);let n=new r4;u[e].children.forEach(e=>{let n=new q(e.geometry.clone(),e.material);e.geometry.computeBoundingBox(),t.add(n)});let r=new ta;return t.children.forEach(e=>r.union(e.geometry.boundingBox??(e.geometry.computeBoundingBox(),e.geometry.boundingBox))),r.getCenter(n),t.children.forEach(e=>{e.geometry.translate(-n.x,-n.y,-n.z),e.castShadow=!0}),{g:t,c:n,size:r.getSize(new r4)}},E.repair=()=>{for(let e of m){e.geo.attributes.position.array.set(e.p0),e.geo.attributes.normal.array.set(e.n0),e.geo.attributes.aD.array.fill(0);for(let t of[`position`,`normal`,`aD`])e.geo.attributes[t].needsUpdate=!0;e.geo.computeBoundingSphere()}E.lost.clear();for(let e in u)u[e].visible=!0;for(let e of v)e.bend=0,e.toe=0;E.hood=0,u.hood&&(u.hood.rotation.x=0,u.hood.position.set(0,0,0)),E.interior&&(E.interior.crack.visible=!1)},E.setHood=t=>{let n=u.hood;if(!n)return;let r=e.model?e.fit.hinge[0]:o.yc(_),i=_;n.rotation.x=-t;let a=Math.cos(-t),s=Math.sin(-t);n.position.set(0,r-(r*a-i*s),i-(r*s+i*a))},E.dispose=()=>{s.traverse(e=>e.geometry?.dispose());for(let e in p)p[e].dispose();E.interior?.tex.dispose(),E.interior?.mats?.forEach(e=>e.dispose()),p.plate?.map.dispose(),p.badge?.map.dispose()},E.envLit=(e,t)=>{for(let n in p)p[n].isMeshStandardMaterial&&(p[n].envMap=e,p[n].envMapIntensity=t*(n===`glass`?1.4:n===`paint`?.8:.85))},E}var d4=.52,f4=9.81,p4=7,m4=W,h4=new m4,g4=new m4,_4=new m4,v4=new tr,y4=class{constructor(e,t,n){this.ctx=e,this.spec=t,this.model=n,this.pos=new m4,this.vel=new m4,this.up=new m4(0,1,0),this.Iz=t.mass*1.55,this.L=t.zf-t.zr,this.a=this.L*.51,this.b=this.L*.49,this.vtop=Math.cbrt(t.power*1e3/.5),this.gt=Array.from({length:p4},(e,t)=>Z(19,this.vtop*1.04,(t/6)**.88)),t.cyl||(this.gt=[this.vtop*1.02]),this.q={},this.wq=[{},{},{},{}],this.cq={},this.powerK=1,this.assist=0,this.nos=1,this.manual=!1,this.zones={front:0,rear:0,left:0,right:0,engine:0},this.onImpact=null,this.place(0,0)}place(e,t){let n=this.ctx.track;e=n.wrap(e),this.pos.set(n.x[e]+n.lx[e]*t,0,n.z[e]+n.lz[e]*t),this.yaw=Math.atan2(n.tx[e],n.tz[e]),this.vel.set(0,0,0),this.r=0,this.idx=e,n.query(this.pos.x,this.pos.z,e,this.q),this.pos.y=this.ctx.terrain.ground(this.pos.x,this.pos.z,this.q),this._h=[0,0,0,0].fill(this.pos.y),Object.assign(this,{steer:0,gear:1,rpm:.12,shiftT:0,sp:n.slope[e],sr:0,pitch:0,roll:0,heave:0,hv:0,vf:0,vl:0,ax:0,ay:0,slipF:0,slipR:0,spin:0,air:!1,airT:0,off:0,wa:[0,0,0,0],wh:[0,0,0,0],ghost:1.5,si:0,sl:0,nit:0,drift:0,kick:0,lift:0,thr:0,brk:0,hand:0,limiter:0})}get kmh(){return Math.abs(this.vf)*3.6}get damage(){let e=this.zones;return X((e.front+e.rear+e.left*.7+e.right*.7)/2.6+e.engine*.25,0,1)}repair(){for(let e in this.zones)this.zones[e]=0;this.model.repair()}world(e,t,n){let r=Math.sin(this.yaw),i=Math.cos(this.yaw);return n.set(this.pos.x+r*t+i*e,this.pos.y,this.pos.z+i*t-r*e)}step(e,t){let{track:n,terrain:r,map:i}=this.ctx,a=this.spec,o=a.mass,s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=this.zones;this.ghost=Math.max(0,this.ghost-e);let u=this.vel.x*s+this.vel.z*c,d=this.vel.x*c-this.vel.z*s,f=Math.abs(u),p=Math.hypot(u,d);n.query(this.pos.x,this.pos.z,this.idx,this.q,14),this.idx=this.q.i;let m=0,h=0,g=a.W-.15,_=this._h,v=[g,-g,g,-g],y=[a.zf,a.zf,a.zr,a.zr];for(let e=0;e<4;e++){let t=this.pos.x+s*y[e]+c*v[e],i=this.pos.z+c*y[e]-s*v[e],a=n.query(t,i,this.idx,this.wq[e],4);_[e]=r.ground(t,i,a),m+=_[e];let o=Math.abs(a.d)>n.hw+.5;this.wq[e].off=o,o||h++}let b=m/4,x=X((_[0]+_[1]-_[2]-_[3])/2/this.L,-1.2,1.2),S=X((_[0]+_[2]-_[1]-_[3])/2/(2*g),-1.2,1.2);this.off=1-h/4;let C=this.assist,w=Z(i.offGrip,i.grip,h/4)*a.grip*(1+d4*C),T=this.vel.y-f4*e,E=this.pos.y+T*e;if(E>b+.035&&this.vel.y>-40)this.pos.y=E,this.vel.y=T,this.air=!0,this.airT+=e;else{let t=(b-this.pos.y)/e;if(this.air){let e=Math.max(0,t-this.vel.y>0?-(this.vel.y-u*x):0);this.airT>.12&&e>1.5&&(this.hv-=e*.35,this.landed=e,e>9&&this.hurt(`front`,(e-8)*.02))}this.pos.y=b,this.vel.y=X(t,-30,u*x+1.2),this.air=!1,this.airT=0}let D=!this.air;if(D?(this.sp=sv(this.sp,x,22,e),this.sr=sv(this.sr,S,22,e)):this.sp=X(this.sp-e*.12,-.5,.6),C){let n=Math.abs(t.steer)<Math.abs(this.si)||t.steer*this.si<0?36:26;this.si=sv(this.si,t.steer,t.analog?30:n,e),t={...t,steer:this.si},this.sl=sv(this.sl,this.si,2.4,e)}let O=C?Math.min(1.4,Math.abs(t.steer-this.sl)):0,k=w*f4,A=X(Math.atan(this.L*k/(u*u+1))*1.05+.1,.1,.62),j=p>5&&u>2?Math.atan2(d,u):0,ee=(this.model.wheels[0].toe+this.model.wheels[1].toe)*.22;if(C){let n=-Math.sign(j),r=Math.abs(j),i=p>8&&!this.air,o=this.drift;this.lift=t.throttle<.3?.6:Math.max(0,(this.lift??0)-e),t.throttle>.8&&this.lift>0&&a.drive<.1&&i&&p<34&&Math.abs(t.steer)>.6&&(this.kick=.3),this.kick=Math.max(0,(this.kick??0)-e),i&&(t.hand>.3||this.kick>0)&&Math.abs(t.steer)>.2?o+=6*e:i&&o>.05&&r>.1&&t.throttle>.4&&t.steer*n>.12?o+=1.5*e:o-=(t.steer*n<-.4?4.5:t.throttle>.4?1.4:3)*e,this.drift=X(o,0,1)}let M=this.drift,N=X(t.steer*A+Math.sign(j)*Math.max(0,Math.abs(j)-.1)*.95+ee*X(p/20,0,1),-.66,.66),te=(t.analog?9:(4.2+8*C)*(1-.25*C*X(p/80,0,1)))*e*(Math.sign(N-this.steer)===Math.sign(this.steer)?1:1.7)*.62;this.steer+=X(N-this.steer,-te,te);let ne=this.steer,P=t.throttle,F=t.brake,re=!1;u<1.2&&F>.1&&P<.1&&(re=!0,F=P=0),u<-.6&&P>.1&&(F=1,P=0),this.thr=P,this.brk=F,this.hand=t.hand,this.shiftT=Math.max(0,this.shiftT-e);let I=this.gt,L=I.length;this.gear<1&&(this.gear=1);let R=f/I[this.gear-1];if(!this.manual||L===1)this.shiftT<=0&&!re&&(R>.965&&this.gear<L&&this.spin<.4?this.shift(1):this.gear>1&&f/I[this.gear-2]<(F>.2?.82:.66)&&this.shift(-1));else if(t.shift){let e=this.gear+t.shift;e>=1&&e<=L&&(t.shift>0||f/I[e-1]<1.04)&&this.shift(t.shift)}R=f/I[this.gear-1];let z=this.gear===1&&R<.4?Z(.12,.42,P):.1,ie=X(Math.max(R+this.spin*.25,z),a.cyl?.11:0,1.02);this.rpm=sv(this.rpm,ie,this.shiftT>0?16:22,e),this.reverse=re;let ae=this.powerK*(1-.55*ov(.25,1,l.engine))*(l.engine>.85&&Math.sin(performance.now()*.02)>.6?.4:1),oe=a.cyl?Math.sin(Math.min(Math.max(R,.45),1)*1.62)**.85:X(R*3.4,.3,1),se=R>1.03?0:a.power*1e3*oe*P*ae/Math.max(f,7);se*=1-.55*M,this.shiftT>.04&&(se*=.15),re&&(se=u>-14?-o*4.5:0);let ce=t.nitro&&!re&&u>3&&this.nos>(this.nit>.1?0:.08);this.nit=sv(this.nit,+!!ce,ce?10:6,e),this.nos=X(this.nos+(ce?-e/4.2:e*(.04+.13*this.drift*(Math.abs(j)>.2))),0,1);let le=1.1*u*u*(this.model.lost.has(`wing`)?.6:1),ue=D?o*f4+le:0,de=X(o*this.ax*.46/this.L,-ue*.32,ue*.32),fe=ue*.49-de,pe=ue*.51+de,me=w*(t.hand>.3?.42:1)*(1-.2*M),he=se*a.drive,ge=se*(1-a.drive),_e=.94-.3*X(Math.abs(t.steer)*.8+Math.abs(j)*2,0,1)*(a.drive?.7:1);this.spin=sv(this.spin,X((Math.abs(ge)/(w*pe+1)-.98)*.9,0,1)*+(P>.5),8,e),ge=X(ge,-w*pe*_e,w*pe*_e*1.5),he=X(he,-w*fe*_e,w*fe*_e*Z(1.5,.75,Math.min(1,Math.abs(t.steer))));let ve=Math.sign(u)*Math.min(1,f/.6),ye=F*w*.96;he-=ve*ye*fe,ge-=ve*ye*pe*.72,t.hand>.3&&(ge=-ve*w*pe*.55);let be=Math.max(f,3.2),xe=Math.atan2(d+this.a*this.r,be)-ne*Math.sign(u||1),Se=Math.atan2(d-this.b*this.r,be),Ce=(e,t,n,r)=>{let i=Math.sqrt(Math.max(.12,1-.72*(n/(t*r+1))**2));return-t*r*i*Math.sin(1.42*Math.atan(15*e))},we=Ce(xe,+w,he,fe),Te=Ce(Se,me*1.13,ge,pe);this.slipF=xe,this.slipR=Se;let Ee=Math.cos(ne),et=Math.sin(ne),tt=.5*u*f+(D?(120+this.off*i.offDrag*o*.7*Math.min(1,f/8))*ve:0)+(D&&P<.05&&!re?o*.35*ve:0),nt=(he*Ee-we*et+ge-tt)/o-(D?f4*this.sp*.95:0)+this.nit*7.5*X(1.25-f/this.vtop,0,1)*(l.engine>.8?.5:1),rt=(we*Ee+he*et+Te)/o-(D?f4*this.sr*.95:0);this.vel.x+=(s*nt+c*rt)*e,this.vel.z+=(c*nt-s*rt)*e,this.r+=(this.a*(we*Ee+he*et)-this.b*Te)/this.Iz*e,this.r*=1-Math.min(.5,(D?1.7:.2)*e);let it=1.25*k/Math.max(f,9);if(!C&&D&&t.hand<.3&&Math.abs(this.r)>it&&Math.sign(this.r)===Math.sign(t.steer||this.r)&&(this.r+=(Math.sign(this.r)*it-this.r)*Math.min(1,9*e)),Math.abs(j)>.7&&this.drift<.3&&(this.r*=1-2.2*e),this.r=X(this.r,-4,4),p<.7&&P<.05&&!re&&D&&(this.vel.x*=.9,this.vel.z*=.9,this.r*=.85),C&&D&&p>5&&u>2){let n=(rt*Math.cos(j)-nt*Math.sin(j))/p,r=Math.min(f*Math.tan(A)/this.L,(1.02+.95*O)*k/Math.max(f,6)),i=this.off>.5?.6:1,a=t.steer*r+(Math.abs(j)>.07?j*1.6:0),o=a,l=16*i;if(M>.02){let e=j?-Math.sign(j):Math.sign(t.steer),r=Math.abs(j);o=Z(a,X(n+((t.hand>.3?.95:X(.32+.6*t.steer*e,.04,.92))-r)*(r<.05&&t.steer?Math.sign(t.steer):e)*3.4,-2.4,2.4),M),l=Z(l,11,M)}if(this.r+=(o-this.r)*Math.min(1,l*C*e),M<.4&&t.hand<.3&&this.off<.6){let n=(X((t.steer*r-j*1.4)*p,-(1.05+.95*O)*k,(1.05+.95*O)*k)-rt)*.95*C*(1-M*2.5)*e;this.vel.x+=c*n,this.vel.z-=s*n}if(M<.1){let t=1.12*r+Math.abs(j)*1.6;Math.abs(this.r)>t&&(this.r+=(Math.sign(this.r)*t-this.r)*Math.min(1,45*C*e))}if(M>.3&&t.throttle>.3){let n=Math.min(1,Math.abs(j)*2)*M*t.throttle*k*.06*(1-this.off)*e/p;this.vel.x+=this.vel.x*n,this.vel.z+=this.vel.z*n}}this.yaw+=this.r*e,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.vf=u,this.vl=d,this.ax=sv(this.ax,nt,12,e),this.ay=sv(this.ay,rt,12,e),this.beta=j,this.pitch=sv(this.pitch,X(-this.ax*.0042,-.05,.06),9,e),this.roll=sv(this.roll,X(this.ay*.0052,-.085,.085),9,e);let B=D?(this.off*.9+.05)*Math.min(1,f/25)*(Math.sin(this.q.s*2.1)+Math.sin(this.q.s*3.7+1))*.6:0;this.hv+=(-this.heave*190-this.hv*17+B*6)*e,this.heave=X(this.heave+this.hv*e,-.09,.09);for(let n=0;n<4;n++){let r=b+x*(y[n]-(a.zf+a.zr)/2)+S*v[n];this.wh[n]=sv(this.wh[n],this.air?-.07:X(_[n]-r,-.07,.07),25,e);let i=n>1&&t.hand>.3||F>.9&&this.off>.5;this.wa[n]+=(i?0:u/this.model.wheels[n].r*(1+(n>1?this.spin*1.5:0)))*e}this.collideStatic()}shift(e){this.gear+=e,this.shiftT=.09,this.shifted=e}impulse(e,t,n,r,i,a){let o=e-this.pos.x,s=t-this.pos.z,c=this.vel.x+this.r*s,l=this.vel.z-this.r*o,u=c*n+l*r;if(u>=0)return 0;let d=this.spec.mass,f=s*n-o*r,p=-(1+i)*u/(1/d+f*f/this.Iz),m=-r,h=c*m+l*n,g=s*m-o*n,_=X(-h/(1/d+g*g/this.Iz),-a*p,a*p),v=n*p+m*_,y=r*p+n*_;return this.vel.x+=v/d,this.vel.z+=y/d,this.r=X(this.r+(s*v-o*y)/this.Iz,-3.2,3.2),-u}local(e,t,n,r){let i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=e-this.pos.x,s=t-this.pos.z;return{p:new m4(o*a-s*i,.48,o*i+s*a),n:new m4(n*a-r*i,0,n*i+r*a)}}contact(e,t,n,r,i,a){i<.25||this.onImpact?.(this,e,t,n,r,i,a)}collideStatic(){let{track:e,colliders:t}=this.ctx,n=this.spec,r=e.bo[this.q.i],i=this._p??=new m4,a=Math.abs(this.q.d)<r;if(Math.abs(this.q.d)>r-3.2&&Math.abs(this.q.d)<r+4)for(let[t,o]of[[n.W,n.zN-.25],[-n.W,n.zN-.25],[n.W,n.zT+.2],[-n.W,n.zT+.2],[0,n.zN],[0,n.zT]]){this.world(t,o,i);let n=e.query(i.x,i.z,this.idx,this.cq,5),s=n.d>0?1:-1,c=(s>0?e.barL:e.barR)[n.i];if(!c||this.pos.y-e.y[n.i]>1.3||n.d>0!=this.q.d>0)continue;let l=a?Math.abs(n.d)-r:r+.4-Math.abs(n.d);if(l<=0||l>3)continue;let u=a?-s:s,d=n.lx*u,f=n.lz*u;this.pos.x+=d*l,this.pos.z+=f*l;let p=this.impulse(i.x,i.z,d,f,c===`snowbank`?.05:.18,c===`snowbank`?.35:.2);this.contact(i.x,i.z,d,f,p*(c===`snowbank`?.55:1),c)}let o=Math.sin(this.yaw),s=Math.cos(this.yaw);t.near(this.pos.x,this.pos.z,e=>{if(e.soft&&!e.soft.alive)return;let t=e.x-this.pos.x,r=e.z-this.pos.z;if(t*t+r*r>(3+e.r)**2)return;let i=t*s-r*o,a=t*o+r*s,c=X(i,-n.W,n.W),l=X(a,n.zT,n.zN),u=c-i,d=l-a,f=Math.hypot(u,d);if(f>e.r)return;let p=Math.hypot(this.vel.x,this.vel.z),m;if(e.soft){if(p>1.5){let t=Math.min(.4,e.soft.mass/420);this.vel.x*=1-t,this.vel.z*=1-t,this.ctx.onBreak?.(this,e.soft,p)}return}if(this.pos.y>(e.top??1e9))return;if(f<.001){let t=n.W-Math.abs(i),r=Math.min(n.zN-a,a-n.zT);t<r?(u=i>0?-1:1,d=0,m=t+e.r):(u=0,d=a>0?-1:1,m=r+e.r)}else u/=f,d/=f,m=e.r-f;let h=u*s+d*o,g=-u*o+d*s,_=this.pos.x+s*c+o*l,v=this.pos.z-o*c+s*l;this.pos.x+=h*m,this.pos.z+=g*m,this.contact(_,v,h,g,this.impulse(_,v,h,g,.15,.3),`tree`)})}hurt(e,t){this.zones[e]=X(this.zones[e]+t,0,1),e===`front`&&(this.zones.engine=X(this.zones.engine+t*.6,0,1))}sync(){let e=this.model,t=Math.sin(this.yaw),n=Math.cos(this.yaw);_4.set(t,this.sp,n).normalize(),h4.set(n,this.sr,-t),g4.crossVectors(_4,h4).normalize(),h4.crossVectors(g4,_4).normalize(),v4.makeBasis(h4,g4,_4),e.root.quaternion.setFromRotationMatrix(v4),e.root.position.copy(this.pos),this.up.copy(g4),e.body.rotation.set(this.pitch,0,this.roll),e.body.position.y=this.heave,e.shadowMesh.visible=!this.air,e.wheels.forEach((e,t)=>{e.h.position.y=e.y+this.wh[t],e.h.rotation.set(0,(e.f?this.steer:0)+e.toe,-e.s*e.bend*1.6),e.sp.rotation.x=this.wa[t]})}},b4=(e,t)=>{let n=e.spec;return[[n.W,n.zN],[-n.W,n.zN],[-n.W,n.zT],[n.W,n.zT]].map(([n,r],i)=>{let a=t[i]??=new m4;return e.world(n,r,a)})},x4=[],S4=[];function C4(e,t){if(e.ghost>0||t.ghost>0)return;let n=e.pos.x-t.pos.x,r=e.pos.z-t.pos.z;if(n*n+r*r>27||Math.abs(e.pos.y-t.pos.y)>1.4)return;let i=b4(e,x4),a=b4(t,S4),o=1e9,s=0,c=0;for(let l of[e.yaw,e.yaw+Math.PI/2,t.yaw,t.yaw+Math.PI/2]){let e=Math.sin(l),t=Math.cos(l),u=1e9,d=-1e9,f=1e9,p=-1e9;for(let n of i){let r=n.x*e+n.z*t;u=Math.min(u,r),d=Math.max(d,r)}for(let n of a){let r=n.x*e+n.z*t;f=Math.min(f,r),p=Math.max(p,r)}let m=Math.min(d-f,p-u);if(m<=0)return;if(m<o){o=m;let i=n*e+r*t>0?1:-1;s=e*i,c=t*i}}let l=(e,t)=>{let n=e.local(t.x,t.z,0,0).p;return Math.abs(n.x)<e.spec.W+.05&&n.z<e.spec.zN+.05&&n.z>e.spec.zT-.05},u=0,d=0,f=0;for(let e of i)l(t,e)&&(u+=e.x,d+=e.z,f++);for(let t of a)l(e,t)&&(u+=t.x,d+=t.z,f++);f?(u/=f,d/=f):(u=(e.pos.x+t.pos.x)/2,d=(e.pos.z+t.pos.z)/2);let p=e.spec.mass,m=t.spec.mass,h=m/(p+m);e.pos.x+=s*o*h,e.pos.z+=c*o*h,t.pos.x-=s*o*(1-h),t.pos.z-=c*o*(1-h);let g=[u-e.pos.x,d-e.pos.z],_=[u-t.pos.x,d-t.pos.z],v=e.vel.x+e.r*g[1]-t.vel.x-t.r*_[1],y=e.vel.z-e.r*g[0]-t.vel.z+t.r*_[0],b=v*s+y*c;if(b>=0)return;let x=g[1]*s-g[0]*c,S=_[1]*s-_[0]*c,C=1/p+1/m+x*x/e.Iz+S*S/t.Iz,w=-1.2*b/C,T=-c,E=s,D=X(-(v*T+y*E)/C*.6,-.22*w,.22*w),O=s*w+T*D,k=c*w+E*D;e.vel.x+=O/p,e.vel.z+=k/p,e.r=X(e.r+(g[1]*O-g[0]*k)/e.Iz*.75,-2.6,2.6),t.vel.x-=O/m,t.vel.z-=k/m,t.r=X(t.r-(_[1]*O-_[0]*k)/t.Iz*.75,-2.6,2.6),e.contact(u,d,s,c,-b*.62,`car`),t.contact(u,d,-s,-c,-b*.62,`car`)}var w4=class{constructor(e,t,n){this.v=e,this.skill=t,this.bias=Math.sin(n*12.9)*1.1,this.lat=this.bias,this.stuck=0,this.inp={steer:0,throttle:0,brake:0,hand:0,shift:0,analog:!0},this.t=n*7}update(e,t,n=0){let r=this.v,i=r.ctx.track,a=r.idx,o=this.inp,s=Math.max(r.vf,0),c=i.hw-1.5;this.t+=e;let l=this.bias*.55,u=1e9,d=0;for(let e of t){if(e===r)continue;let t=e.idx-a;t>i.n/2&&(t-=i.n),t<-i.n/2&&(t+=i.n),t*=i.ds;let n=e.q.d,o=r.q.d-n,f=s-e.vf,p=9+s*.35+Math.max(0,f)*1.6;if(t<-5.5||t>p||Math.abs(o)>3.4)continue;let m=Math.abs(o)>.7?Math.sign(o):n>0?-1:1;Math.abs(n+m*2.9)>c+.4&&Math.abs(o)<1.9&&(m=-m);let h=Math.abs(t)<5.5?1:X(1.25-t/p,0,1);h>d&&(f>-1.5||t<8)&&(d=h,l=Z(l,n+m*3-i.off[a],h)),t>1.5&&Math.abs(o)<2.35&&(u=Math.min(u,Math.max(e.vf,3)+(t-7)*.75))}this.lat+=X(l-this.lat,-2.4*e,2.4*e);let f=6+s*.42,p=i.wrap(a+Math.round(f/i.ds)),m=X(X(i.off[a]+this.lat,-c,c)-r.q.d,-2.5,2.5),h=X(X(i.off[p]+this.lat,-c,c)+m*.55*X(s/15,.2,1),-c-.3,c+.3),g=i.x[p]+i.lx[p]*h,_=i.z[p]+i.lz[p]*h,v=Math.sin(r.yaw),y=Math.cos(r.yaw),b=g-r.pos.x,x=_-r.pos.z,S=b*y-x*v,C=b*v+x*y,w=S*S+C*C,T=2*S/w,E=Math.atan(r.L*T*1.08)+(s>6?X((s*T-r.r)*.11,-.12,.12):0);C<0&&(E=Math.sign(S)*.6);let D=i.map.grip*r.spec.grip*9.81,O=X(Math.atan(r.L*D/(s*s+1))*1.05+.1,.1,.62);if(o.steer=X(E/O,-1,1),r.assist&&s>6&&C>0){let e=Math.min(s*Math.tan(O)/r.L,1.02*D*(1+d4)/s);o.steer=X((s*T*1.05+(s*T-r.r)*.35)/e,-1,1)}let k=i.wrap(a+Math.round(s*.12/i.ds)),A=i.vmax[k]*Math.sqrt(r.spec.grip)*(this.skill+n)*(i.map.ai??1)*(1-.018*Math.min(5,Math.abs(r.q.d-i.off[a])))*(1+.012*Math.sin(this.t*.4));Math.abs(r.q.d)>i.hw&&(A=Math.min(A,24)),A=Math.min(A,u);let j=A-s;o.throttle=X(j*.45+.35,0,1),o.brake=j<-1?X(-j*.28,0,1)*(1-.45*Math.abs(o.steer)):0,s>12&&(o.throttle*=1-X((Math.abs(o.steer)-.6)/.4,0,1)*.75),Math.abs(r.beta)>.16&&(o.throttle*=.35),this.rev=Math.max(0,(this.rev??0)-e),this.rev>0&&(o.throttle=0,o.brake=1,o.steer*=-1),this.stuck=Math.abs(r.vf)<1.6?this.stuck+e:Math.max(0,this.stuck-e*2),this.stuck>2&&this.rev<=0&&!this.tried&&(this.rev=1.6,this.tried=1),r.vf>8&&(this.tried=0);let ee=Math.abs(r.q.d)>i.hw+45||Math.abs(cv(r.yaw-Math.atan2(i.tx[a],i.tz[a])))>2.4&&this.stuck>1;return(this.stuck>5||ee)&&(r.place(a+2,X(r.q.d,-3,3)),r.ghost=3,this.stuck=0,this.tried=0),o.nitro=!!this.nitro&&o.throttle>.95&&A-s>9&&Math.abs(o.steer)<.25&&s>22&&r.nos>(r.nit>.3?.02:.75)&&Math.abs(i.lineK[i.wrap(a+Math.round(s*.8/i.ds))])<.004,o}},T4=W,E4=Math.random,e3=class{constructor(e,t){this.n=t,this.i=0,this.p=Array.from({length:t},()=>({l:0}));let n=new op;n.setAttribute(`position`,new K([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=e=>{let n=new hs(new Float32Array(t*e),e);return n.setUsage(pt),n};this.a=r(4),this.b=r(4),this.c=r(4),n.setAttribute(`a`,this.a),n.setAttribute(`b`,this.b),n.setAttribute(`c`,this.c),n.instanceCount=0;let i=new dd({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{t:{value:ty().puff}},vertexShader:`attribute vec4 a,b,c; varying float vy; varying vec2 u; varying vec4 vb; varying float vk; void main(){ u=position.xy*.5+.5; vb=b; vk=c.w; vec4 mv=modelViewMatrix*vec4(a.xyz,1.); if(c.w<.5) vb.a*=smoothstep(2.4,6.,-mv.z); vec3 sv=(viewMatrix*vec4(c.xyz,0.)).xyz; vec2 q=position.xy; if(c.w>.5){ vec2 d=normalize(sv.xy+1e-5); float L=a.w*(1.+length(sv.xy)*1.1); mv.xy+=d*q.y*L+vec2(-d.y,d.x)*q.x*a.w; } else { float s=sin(c.x),k=cos(c.x); q=mat2(k,-s,s,k)*q; vy=q.y; mv.xy+=q*a.w; } gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D t; varying float vy; varying vec2 u; varying vec4 vb; varying float vk; void main(){ float a; if(vk>.5){ vec2 q=u*2.-1.; a=smoothstep(1.,.0,length(q)); gl_FragColor=vec4(vb.rgb*a,a*.1); } else { a=texture2D(t,u).a*vb.a*smoothstep(-.75,.1,vy); gl_FragColor=vec4(vb.rgb*a,a); } }`});this.m=new q(n,i),this.m.frustumCulled=!1,this.m.renderOrder=6,e.add(this.m)}add(e){let t=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(t,{l:e.life,L:e.life,x:e.x,y:e.y,z:e.z,vx:e.vx??0,vy:e.vy??0,vz:e.vz??0,s0:e.s0,s1:e.s1??e.s0,r:e.r,g:e.g,b:e.b,al:e.al??1,gr:e.gr??0,dr:e.dr??0,k:+!!e.spark,ro:E4()*6,fy:e.fy})}update(e){let t=0,n=this.a.array,r=this.b.array,i=this.c.array;for(let a of this.p){if(a.l<=0||(a.l-=e,a.l<=0))continue;a.vy-=a.gr*e;let o=Math.exp(-a.dr*e);a.vx*=o,a.vy*=o,a.vz*=o,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.k&&a.y<a.fy&&(a.y=a.fy,a.vy*=-.4);let s=1-a.l/a.L,c=t*4;n[c]=a.x,n[c+1]=a.y,n[c+2]=a.z,n[c+3]=Z(a.s0,a.s1,Math.sqrt(s));let l=a.k?1-s*s:a.al*Math.min(1,s*8)*(1-s);r[c]=a.r*(a.k?1-s*.7:1),r[c+1]=a.g*(a.k?1-s:1),r[c+2]=a.b*(a.k?(1-s)**2:1),r[c+3]=l,a.k?(i[c]=a.vx*.12,i[c+1]=a.vy*.12,i[c+2]=a.vz*.12):i[c]=a.ro+s*1.2,i[c+3]=a.k,t++}this.m.geometry.instanceCount=t;for(let e of[this.a,this.b,this.c])e.clearUpdateRanges(),e.addUpdateRange(0,t*4),e.needsUpdate=!0}},t3=class{constructor(e,t=1400){this.n=t,this.i=0;let n=new lo;this.p=new ba(new Float32Array(t*12),3),this.c=new ba(new Float32Array(t*4),1);let r=[];for(let e=0;e<t;e++){let t=e*4;r.push(t,t+1,t+2,t+1,t+3,t+2)}n.setAttribute(`position`,this.p),n.setAttribute(`al`,this.c),n.setIndex(r),this.m=new q(n,new dd({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{col:{value:new G(328965)}},vertexShader:`attribute float al; varying float v; void main(){ v=al; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 col; varying float v; void main(){ gl_FragColor=vec4(col,v); }`})),this.m.frustumCulled=!1,this.m.renderOrder=1,e.add(this.m)}add(e,t,n,r,i,a,o,s){let c=[t+i*o,n,r+a*o,t-i*o,n,r-a*o,s],l=e.last;if(e.last=c,!l||Math.hypot(l[0]-c[0],l[2]-c[2])>4)return;let u=this.i;this.i=(u+1)%this.n,this.p.array.set([l[0],l[1],l[2],l[3],l[4],l[5],c[0],c[1],c[2],c[3],c[4],c[5]],u*12),this.c.array.set([l[6],l[6],s,s],u*4),this.p.addUpdateRange(u*12,12),this.c.addUpdateRange(u*4,4),this.p.needsUpdate=this.c.needsUpdate=!0}},n3=class{constructor(e){this.ctx=e,this.pt=new e3(e.scene,e.gfx.q.parts),this.sk=new t3(e.scene),this.deb=[];let t=new G(e.map.dust??9079440);this.dust=[t.r,t.g,t.b],this.snow=e.map.surface===`snow`,this.snow&&this.sk.m.material.uniforms.col.value.set(5992584),this.amb=e.map.sky.night?.16:.85,this.st=new Map,this.tmp=new T4;let n=new lo;n.setAttribute(`position`,new K([-1,0,-.6,1,.1,-.4,.2,0,1],3)),n.computeVertexNormals(),this.shG=n,this.nS=160,this.sh=new Cs(n,new J({side:2,roughness:.3,metalness:.4}),this.nS),this.sh.frustumCulled=!1,this.shs=Array.from({length:this.nS},()=>({l:0,p:new T4(0,-99,0),v:new T4,r:new dr,w:new T4,s:0})),this.si=0;for(let e=0;e<this.nS;e++)this.sh.setColorAt(e,new G(1,1,1));e.scene.add(this.sh)}gy(e,t,n){return this.ctx.terrain.ground(e,t,this.ctx.track.query(e,t,n,this._q??={},8))}spark(e,t,n,r,i,a){for(let o=0;o<a;o++)this.pt.add({x:e,y:t+E4()*.3,z:n,vx:r*(.3+E4()*.7)+(E4()-.5)*7,vy:E4()*5,vz:i*(.3+E4()*.7)+(E4()-.5)*7,s0:.014+E4()*.018,r:9,g:5,b:1.6,life:.25+E4()*.6,gr:9,spark:1,fy:t-.4})}smoke(e,t,n,r,i,a,o,s,c,l,u){let d=this.amb;this.pt.add({x:e,y:t,z:n,vx:r+(E4()-.5),vy:i+E4()*.5,vz:a+(E4()-.5),r:o[0]*d,g:o[1]*d,b:o[2]*d,s0:s,s1:c,al:l,life:u*(.7+E4()*.6),dr:1.6})}shard(e,t,n,r,i,a,o=.05){let s=new G(i);for(let i=0;i<a;i++){let i=this.si;this.si=(i+1)%this.nS;let a=this.shs[i];a.l=9,a.p.set(e+(E4()-.5)*.4,t+E4()*.3,n+(E4()-.5)*.4),a.v.set(r.x*(.4+E4()*.5)+(E4()-.5)*6,1+E4()*4.5,r.z*(.4+E4()*.5)+(E4()-.5)*6),a.w.set(E4()*18,E4()*18,E4()*18),a.s=o*(.4+E4()),a.fy=null,this.sh.setColorAt(i,s)}this.sh.instanceColor.needsUpdate=!0}glass(e,t,n){e.world(t.x,t.z,this.tmp),this.shard(this.tmp.x,this.tmp.y+.6,this.tmp.z,e.vel,0xcfe4ee,n,.03)}debris(e,t){let n=e.g;t.model.root.updateMatrixWorld(!0),n.position.copy(e.c).applyMatrix4(t.model.body.matrixWorld),n.quaternion.copy(t.model.root.quaternion),this.ctx.scene.add(n),this.deb.push({g:n,v:t.vel.clone().multiplyScalar(.72).add(new T4((E4()-.5)*4,2.2+E4()*2.5,(E4()-.5)*4)),w:new T4((E4()-.5)*8,(E4()-.5)*6,(E4()-.5)*8),l:24,h:Math.max(.05,Math.min(e.size.y,e.size.z)*.35),idx:t.idx,own:!0}),this.deb.length>26&&this.rm(this.deb.shift())}rm(e){this.ctx.scene.remove(e.g),e.own&&e.g.traverse(e=>e.geometry?.dispose())}breakProp(e,t,n){s2.hit(t);let r=new ii,i=new q(t.geo,t.mats);i.castShadow=!0,i.position.y=-.7,r.add(i),r.position.set(t.x,t.y+.7,t.z),r.rotation.y=t.a,this.ctx.scene.add(r),this.deb.push({g:r,v:e.vel.clone().multiplyScalar(.75+E4()*.35).add(new T4((E4()-.5)*3,2.5+n*.09,(E4()-.5)*3)),w:new T4((E4()-.5)*12,(E4()-.5)*8,(E4()-.5)*12),l:16,h:.12,idx:e.idx})}impact(e,t,n,r,i){let a=e.pos.y+.45,o=X(r*2.4,2,34)|0;if(i===`snowbank`)for(let r=0;r<o*.6;r++)this.smoke(t,a,n,e.vel.x*.4,1.5,e.vel.z*.4,[1,1.03,1.1],.4,2.2,.7,.9);else{if(i===`tree`){for(let e=0;e<6;e++)this.smoke(t,a,n,0,.6,0,this.dust,.3,1.4,.4,.8);this.shard(t,a,n,e.vel,5914664,6,.06)}i!==`wood`&&i!==`tree`&&this.spark(t,a,n,e.vel.x,e.vel.z,o),r>4&&(this.shard(t,a,n,e.vel,e.model.M.paint.color,X(r*.8,2,14)|0,.055),this.shard(t,a,n,e.vel,1052948,X(r*.6,2,10)|0,.07))}}car(e,t,n){let r=this.st.get(e);r||this.st.set(e,r={w:[{},{},{},{}],a:0,e:0});let i=e.spec,a=Math.hypot(e.vf,e.vl),o=X((Math.abs(e.slipR)-.15)*3.2,0,1)*+(a>5),s=Math.max(o,e.spin,e.hand>.3&&a>4?.8:0),c=X((Math.abs(e.slipF)-.17)*3,0,1)*+(a>8);e.squeal=e.air?0:Math.max(s,c*.7)*(1-e.off),r.a+=t;let l=r.a>.022;if(l&&(r.a=0),e.air||!n){r.w.forEach(e=>e.last=null);return}let u=Math.cos(e.yaw),d=-Math.sin(e.yaw),f=this.snow&&this.ctx.track.zone[e.idx]!==2;for(let t=0;t<4;t++){let n=t<2,o=n?c:s,p=r.w[t],m=(t%2?-1:1)*(i.W-.17);e.world(m,n?i.zf:i.zr,this.tmp);let h=e.wq[t].off,g=e._h[t],_=this.tmp.x,v=this.tmp.z,y=h||f?a>2?.3+o*.3:0:o>.12?o*.6:0;y>0?this.sk.add(p,_,g+.025,v,u,d,n?.13:.16,y):p.last=null,l&&(h||f?a>7&&E4()<.35+o*.65&&this.smoke(_,g+.15,v,e.vel.x*.35,.8+a*.02,e.vel.z*.35,this.dust,.25,1.1+a*.03+o,(this.snow?h?.3:.16:.42)+o*.25,.9):o>.3&&!n?this.smoke(_,g+.3,v,e.vel.x*.3,.8,e.vel.z*.3,[.82,.83,.86],.35,1.2+o*1.3,.2*o,1.2):this.ctx.map.id===`city`&&a>14&&!n&&this.smoke(_,g+.1,v,e.vel.x*.5,.7,e.vel.z*.5,[.75,.8,1],.15,.7,.2,.4))}let p=e.zones.engine;if(l&&p>.3&&E4()<.25+p*.6){e.world((E4()-.5)*.7,i.zf+.1,this.tmp);let t=p>.7?.1:.75;this.smoke(this.tmp.x,this.tmp.y+.8,this.tmp.z,e.vel.x*.55,1.6,e.vel.z*.55,[t,t,t],.2,1.3+p,.25+p*.35,1.5)}if(l&&Object.values(e.zones).some(e=>e>.6)&&a>15&&e.model.lost.has(`fbump`)&&E4()<.3&&(e.world(E4()-.5,i.zf,this.tmp),this.spark(this.tmp.x,this.tmp.y+.08,this.tmp.z,e.vel.x*.5,e.vel.z*.5,2)),e.model.hood>0&&!e.model.lost.has(`hood`)){let n=X(e.model.hood+(a>20?(a-20)*.004*(1+.3*Math.sin(performance.now()*.03)):0)+e.heave*1.5,.05,e.zones.front>.65?1.15:.32);r.h=Z(r.h??0,n,1-Math.exp(-10*t)),e.model.setHood(r.h)}else r.h=0}update(e){this.pt.update(e);for(let t=this.deb.length-1;t>=0;t--){let n=this.deb[t];if(n.l-=e,n.l<=0){this.rm(n),this.deb.splice(t,1);continue}if(n.rest)continue;n.v.y-=9.8*e,n.g.position.addScaledVector(n.v,e),n.g.rotation.x+=n.w.x*e,n.g.rotation.y+=n.w.y*e,n.g.rotation.z+=n.w.z*e;let r=this.gy(n.g.position.x,n.g.position.z,n.idx)+n.h;n.idx=this._q.i,n.g.position.y<r&&(n.g.position.y=r,n.v.y<-1.5&&n.w.multiplyScalar(.6),n.v.y*=-.32,n.v.x*=.8,n.v.z*=.8,n.w.multiplyScalar(.9),n.v.lengthSq()<.4&&(n.rest=!0))}let t=this._m??=new tr,n=this._qt??=new an,r=this._s??=new T4;this.shs.forEach((i,a)=>{i.l<=0||i.done?i.l>0?i.l-=e:i.s&&(i.s=0,i.done=!1,this.sh.setMatrixAt(a,t.makeScale(0,0,0))):(i.l-=e,i.fy??=this.gy(i.p.x,i.p.z,this.ctx.player?.idx??-1)+.02,i.v.y-=9.8*e,i.p.addScaledVector(i.v,e),i.r.x+=i.w.x*e,i.r.y+=i.w.y*e,i.p.y<i.fy&&(i.p.y=i.fy,i.v.y*=-.35,i.v.x*=.6,i.v.z*=.6,i.w.multiplyScalar(.5)),this.sh.setMatrixAt(a,t.compose(i.p,n.setFromEuler(i.r),r.setScalar(i.s))))}),this.sh.instanceMatrix.needsUpdate=!0}},r3=class{constructor(){this.vol=.8}start(){if(this.ac){this.ac.resume();return}let e=this.ac=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,this.out.connect(t).connect(e.destination);let n=(this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.sq=this.loop(`bandpass`,1150,5),this.sq2=this.loop(`bandpass`,1720,9),this.wind=this.loop(`lowpass`,500,.4),this.grit=this.loop(`bandpass`,320,.7),this.scr=this.loop(`bandpass`,2600,1.4),this.nz=this.loop(`bandpass`,1500,.6),this.nl=this.loop(`lowpass`,190,.8)}setVol(e){this.vol=e,this.out&&this.out.gain.setTargetAtTime(e,this.ac.currentTime,.05)}loop(e,t,n){let r=this.ac,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain();return i.buffer=this.noise,i.loop=!0,i.loopStart=Math.random(),a.type=e,a.frequency.value=t,a.Q.value=n,o.gain.value=0,i.connect(a).connect(o).connect(this.out),i.start(0,Math.random()),{s:i,fl:a,g:o}}engine(e){if(this.stopEngine(),!this.ac)return;let t=this.ac,n=t.sampleRate,r=Math.round(.4*n),i=i=>{let a=t.createBuffer(1,r,n),o=a.getChannelData(0);if(e){let t=e*10;for(let a=0;a<t;a++){let s=Math.round(a/t*r),c=a%e,l=(.8+.25*Math.sin(c*2.4)+.12*Math.random())*(c%2?1:.82),u=Math.round(n*.03),d=95+c%3*6,f=240+c%2*25;for(let e=0;e<u;e++){let t=e/n,a=Math.exp(-t*(i?95:160));o[(s+e)%r]+=l*a*(Math.sin(6.283*d*t)*.9+Math.sin(6.283*f*t+c)*.55+Math.sin(3832.63*t)*(i?.4:.12)+(Math.random()*2-1)*(i?.32:.12)*Math.exp(-t*200))}}}else for(let e=0;e<r;e++){e/n;let t=t=>Math.sin(2*Math.PI*Math.round(t*r/n)*(e/r));o[e]=t(300)*.4+t(900)*.22+t(1510)*.13+t(2230)*.09}let s=0;for(let e=0;e<r;e++)s=Math.max(s,Math.abs(o[e]));for(let e=0;e<r;e++)o[e]=Math.tanh(o[e]/s*1.8)*.75;return a},a=(e,n)=>{let r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();return r.buffer=e,r.loop=!0,i.type=`lowpass`,i.frequency.value=n,a.gain.value=0,r.connect(i).connect(a).connect(this.out),r.start(),{s:r,fl:i,g:a}};this.en={on:a(i(!0),3e3),off:a(i(!1),1200),cyl:e}}stopEngine(){this.en&&=(this.en.on.s.stop(),this.en.off.s.stop(),null)}update(e,t,n,r){if(!this.ac||!this.en)return;let i=this.ac.currentTime,a=(e,t,n=.04)=>e.setTargetAtTime(t,i,n),o=this.en,s=+!!r,c=Math.abs(e.vf),l=X(e.rpm*t/3e3,.18,6)*(o.cyl?1:.32);for(let e of[o.on,o.off])a(e.s.playbackRate,l,.02);let u=e.thr*(e.shiftT>.02?.3:1),d=n?.75:1;a(o.on.g.gain,s*d*(.08+.36*u)*(.6+.5*e.rpm)),a(o.off.g.gain,s*d*(.3*(1-u*.8))*(.5+.4*e.rpm)),a(o.on.fl.frequency,(n?900:1500)+5200*e.rpm*(.35+.65*u));let f=X(e.squeal??0,0,1)*s*(e.ctx.map.surface===`snow`?0:1);a(this.sq.g.gain,f*.3),a(this.sq2.g.gain,f*.2),a(this.sq.fl.frequency,850+c*7),a(this.wind.g.gain,s*X(c/90,0,1)**2*(n?.16:.3)),a(this.wind.fl.frequency,300+c*14),a(this.grit.g.gain,s*(e.air?0:X(c/30,0,1)*(e.off*.5+(e.ctx.map.surface===`snow`?.16:.03)))),a(this.nz.g.gain,s*e.nit*.3),a(this.nz.fl.frequency,1100+900*e.nit+c*6),a(this.nl.g.gain,s*e.nit*.55),this.sc=Math.max(0,(this.sc??0)-.12),a(this.scr.g.gain,s*Math.min(.35,this.sc))}scrape(e){this.sc=Math.min(.5,(this.sc??0)+e)}burst(e,t,n,r,i,a){if(!this.ac)return;let o=this.ac,s=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=this.noise,l.type=e,l.frequency.setValueAtTime(t,s),a&&l.frequency.exponentialRampToValueAtTime(a,s+i),l.Q.value=n,u.gain.setValueAtTime(r,s),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(this.out),c.start(s,Math.random(),i+.05)}tone(e,t,n=.2,r=`sine`,i){if(!this.ac)return;let a=this.ac,o=a.currentTime,s=a.createOscillator(),c=a.createGain();s.type=r,s.frequency.setValueAtTime(e,o),i&&s.frequency.exponentialRampToValueAtTime(i,o+t),c.gain.setValueAtTime(n,o),c.gain.exponentialRampToValueAtTime(.001,o+t),s.connect(c).connect(this.out),s.start(o),s.stop(o+t)}crash(e,t){let n=X(e/20,.12,1);if(this.burst(`lowpass`,900+1500*n,.7,.95*n,.25+.4*n,120),this.burst(`bandpass`,2300,1.2,.45*n,.18+.25*n,700),this.tone(95,.22,.6*n,`sine`,38),t)for(let e=0;e<7;e++)setTimeout(()=>this.tone(2600+Math.random()*3600,.12,.05,`triangle`),e*28+Math.random()*60)}shift(){this.burst(`bandpass`,420,1.2,.22,.09,180)}pop(){this.burst(`bandpass`,260+Math.random()*200,1.4,.5,.08,120)}},i3=W,a3=[{id:`chase`,n:`Sau xe`},{id:`far`,n:`Sau xe – xa`},{id:`cockpit`,n:`Buồng lái`},{id:`wheel`,n:`Cận vô lăng`},{id:`hood`,n:`Nắp capo`},{id:`bumper`,n:`Cản trước`},{id:`tv`,n:`Truyền hình`},{id:`drone`,n:`Flycam`},{id:`passenger`,n:`Ghế phụ`}],o3=new an().setFromAxisAngle(new i3(0,1,0),Math.PI),s3=class{constructor(e,t){this.cam=e,this.ctx=t,this.i=0,this.pos=new i3,this.look=new i3,this.yaw=0,this.shake=0,this.orbit={x:0,y:0,t:0},this.fov=62,this.zoom=1,this.snap=!0,this.hx=0,this.hz=0,this.sr=0}get id(){return a3[this.i].id}get inside(){return this.id===`cockpit`||this.id===`wheel`||this.id===`passenger`}next(){this.zoom=1,this.orbit.x=this.orbit.y=0,this.i=(this.i+1)%a3.length,this.snap=!0}set(e){this.zoom=1,this.orbit.x=this.orbit.y=0,this.i=Math.max(0,a3.findIndex(t=>t.id===e)),this.snap=!0}update(e,t,n){let r=t.nit??0,i=this.cam,a=this.id,o=t.model,s=Math.max(0,t.vf),c=X(s/85,0,1),l=this.orbit;l.t=Math.max(0,l.t-e),l.t<=0&&a!==`passenger`&&(l.x=sv(l.x,0,5,e),l.y=sv(l.y,0,5,e)),this.shake=Math.max(0,this.shake-e*2.2);let u=t.air?0:t.off*Math.min(1,s/20)*.35+c*c*.12,d=this.shake*this.shake+u*.06+r*.035,f=performance.now()/1e3,p=(Math.sin(f*47)+Math.sin(f*31+1))*.5*d,m=(Math.sin(f*53+2)+Math.sin(f*37))*.5*d,h=.25,g=60;if(a===`chase`||a===`far`){let o=a===`far`,u=(o?7.6:5.35)+c*.9+r*.75-X(t.ax*.03,-.35,.5),d=o?2.35:1.62,f=s>4?Math.atan2(t.vel.x,t.vel.z):t.yaw,h=t.yaw+X(cv(f-t.yaw),-.7,.7)*.62;this.snap&&(this.yaw=t.yaw),this.yaw+=cv(h-this.yaw)*(1-Math.exp(-9*e));let _=this.yaw+l.x+(n?Math.PI:0),v=Math.sin(_),y=Math.cos(_);this.sy=this.snap?t.sp:sv(this.sy??0,t.sp,5,e),this.py=this.snap?t.pos.y:sv(this.py,t.pos.y,16,e);let b=X(l.y,-.25,1.2),x=Math.cos(b),S=this.py+d+Math.sin(b)*u-this.sy*u*.75;i.position.set(t.pos.x-v*u*x+p*.25,S+m*.2,t.pos.z-y*u*x+p*.2);let C=this.ctx.terrain.ground(i.position.x,i.position.z,this.ctx.track.query(i.position.x,i.position.z,t.idx,this._q??={},10))+.55;i.position.y<C&&(i.position.y=C),this.look.set(t.pos.x+v*3.2,this.py+(o?1.05:.92)+this.sy*3,t.pos.z+y*3.2),i.up.set(0,1,0),i.lookAt(this.look),this.sr=sv(this.sr,X(t.r*c*.075,-.06,.06),5,e),i.rotateZ(this.sr+p*.02),g=58+c*20}else if(a===`tv`){let e=this.ctx.track,n=Math.floor(t.idx/46)*46+26;if(n!==this.tvI||this.snap){this.tvI=n;let t=e.wrap(n),r=e.off[t]>0?-1:1,a=e.zone[t],o=r*(a===2?e.hw+.9:a?e.hw+3.6:e.barOff+3.1);i.position.set(e.x[t]+e.lx[t]*o,0,e.z[t]+e.lz[t]*o),i.position.y=Math.max(e.y[t],this.ctx.terrain.height(i.position.x,i.position.z))+(a===2?1.6:2.3+n*7%3),a===2&&(i.position.y=e.y[t]+1.9)}i.up.set(0,1,0),i.lookAt(t.pos.x+t.vel.x*.06,t.pos.y+.7,t.pos.z+t.vel.z*.06),g=X(2*Math.atan(4.6/i.position.distanceTo(t.pos))*180/Math.PI,12,62)}else if(a===`drone`){let n=t.yaw+Math.PI+.5*Math.sin(f*.12)+l.x,r=this.ctx.track.zone[t.idx]===2,a=r?7:15,o=t.pos.x+Math.sin(r?t.yaw+Math.PI:n)*a,s=t.pos.z+Math.cos(r?t.yaw+Math.PI:n)*a,c=t.pos.y+(r?3:9+l.y*9);this.snap&&this.pos.set(o,c,s),this.pos.set(sv(this.pos.x,o,3.5,e),sv(this.pos.y,c,3.5,e),sv(this.pos.z,s,3.5,e)),this.pos.x+=t.vel.x*e*.8,this.pos.z+=t.vel.z*e*.8,i.position.copy(this.pos),i.up.set(0,1,0),i.lookAt(t.pos.x+t.vel.x*.25,t.pos.y+.5,t.pos.z+t.vel.z*.25),g=55}else{let r=t.spec,s=this._e??=new i3;this.hx=sv(this.hx,X(t.ay*.0022,-.028,.028),6,e),this.hz=sv(this.hz,X(-t.ax*.003,-.03,.045),6,e);let u=0,d=-.045;a===`cockpit`?(s.copy(o.eye),s.z-=.09,h=.06,g=54+c*7,u=this.steerLook=sv(this.steerLook??0,X(t.steer*.7,-.22,.22),4,e),d=-.075):a===`wheel`?(s.copy(o.eye),s.y-=.02,s.z-=.03,h=.05,g=52+c*4,d=-.24):a===`passenger`?(s.copy(o.eye),s.x=-.31,s.y+=.015,s.z-=.1,h=.05,g=62,u=.88,d=-.36):(a===`hood`?(s.set(0,r.cowl[1]+.3,r.cowl[0]-.05),g=64+c*14):(s.set(0,.52,r.zN+.12),g=68+c*16),h=.1),this.inside&&(s.x-=+this.hx,s.z+=this.hz,s.y+=t.heave*.35),o.body.updateWorldMatrix(!0,!1),i.position.copy(s).applyMatrix4(o.body.matrixWorld),(a===`hood`||a===`bumper`)&&(o.root.updateWorldMatrix(!0,!1),i.position.copy(s).applyMatrix4(o.root.matrixWorld)),i.quaternion.copy(o.root.quaternion).multiply(o3),i.rotateY(u+l.x+(n?Math.PI:0)),i.rotateX(d-l.y*.6+m*.03+t.pitch*-.5),i.rotateZ(p*.025+this.hx*.35)}g=(g+r*(this.inside?5:11))*this.zoom,o.interior?.arms.forEach(e=>{e.arm.visible=e.h.visible=a!==`passenger`}),a===`cockpit`||a===`wheel`?o.seatHide?.forEach(e=>e.visible=!1):o.seatHide?.forEach(e=>e.visible=!0),this.fov=this.snap?g:sv(this.fov,g,5,e);let _=i.aspect<1.5?1+(1.5-i.aspect)*.35:1;(Math.abs(i.fov-this.fov*_)>.01||i.near!==h)&&(i.fov=this.fov*_,i.near=h,i.updateProjectionMatrix()),this.snap=!1}},c3=e=>document.querySelector(e),l3=e=>e==null||!isFinite(e)?`--:--.---`:`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}.${String(Math.floor(e*1e3%1e3)).padStart(3,`0`)}`,u3=`"Barlow",Arial,sans-serif`,d3=class{constructor(){this.tach=c3(`#tach`).getContext(`2d`),this.map=c3(`#minimap`).getContext(`2d`),this.dmg=c3(`#dmg`).getContext(`2d`),this.f=0}setTrack(e,t,n){let r=this.R=1e3,i=this.base=document.createElement(`canvas`);i.width=i.height=640;let a=i.getContext(`2d`),o=a.createImageData(640,640),s=n.water??-1e9,c=new Float32Array(409600),l=n.id===`city`?1e9:14;this.t=e,this.k=640/(2*r);for(let e=0;e<640;e++)for(let n=0;n<640;n++)c[e*640+n]=t.height(r-n/640*2*r,r-e/640*2*r);for(let e=0;e<640;e++)for(let t=0;t<640;t++){let n=e*640+t,r=c[n],i=c[n+ +(t<639)],a=c[n+(e<639?640:0)],u=X(1+(r-i)*.05+(r-a)*.05,.6,1.5),d=26*u,f=32*u,p=34*u;r<s?(d=44,f=104,p=112):i<s||a<s?(d=120,f=160,p=160):(Math.floor(r/l)!==Math.floor(i/l)||Math.floor(r/l)!==Math.floor(a/l))&&(d+=34,f+=36,p+=36),o.data.set([d,f,p,235],n*4)}a.putImageData(o,0,0),a.lineJoin=`round`;for(let[t,n]of[[9,`rgba(6,10,12,.8)`],[5.5,`#d8d4c8`]]){a.strokeStyle=n,a.lineWidth=t,a.beginPath();for(let t=0;t<e.n;t+=2){let[n,r]=this.mp(e.x[t],e.z[t]);t?a.lineTo(n,r):a.moveTo(n,r)}a.closePath(),a.stroke()}c3(`#place`).textContent=n.name}mp(e,t){return[(this.R-e)*this.k,(this.R-t)*this.k]}update(e){if(this.f++%2)return;let t=e.p,n=this.tach,r=Math.PI*.72,i=Math.PI*1.86,a=t.spec.red,o=a>12e3?2e3:1e3,s=(e,t)=>{let n=r+(i-r)*t;return[280+Math.cos(n)*e,280+Math.sin(n)*e]};n.clearRect(0,0,560,560);let c=n.createRadialGradient(280,280,40,280,280,262);c.addColorStop(0,`rgba(6,12,14,.55)`),c.addColorStop(.8,`rgba(6,12,14,.3)`),c.addColorStop(1,`rgba(6,12,14,0)`),n.fillStyle=c,n.beginPath(),n.arc(280,280,274,0,7),n.fill(),n.textAlign=`center`,n.textBaseline=`middle`;let l=Math.ceil(a/o+.2)*o/a,u=X(t.rpm,0,1.02)/l,d=(e,t,r,i,a)=>{n.strokeStyle=a,n.lineWidth=i,n.beginPath(),n.moveTo(...s(e,r)),n.lineTo(...s(t,r)),n.stroke()};n.lineCap=`butt`,n.strokeStyle=`rgba(255,255,255,.85)`,n.lineWidth=3,n.beginPath(),n.arc(280,280,236,r,r+(i-r)*.9/l),n.stroke(),n.strokeStyle=`#e8442e`,n.lineWidth=6,n.beginPath(),n.arc(280,280,235,r+(i-r)*.9/l,i),n.stroke();let f=Math.round(l*a/o);for(let e=0;e<=f*4;e++){let t=e/(f*4),r=e%4==0;d(236,r?212:224,t,r?4:2,t>.9/l?`#ff5a40`:`#fff`),r&&(n.fillStyle=t>.9/l?`#ff6a50`:`#fff`,n.font=`500 27px ${u3}`,n.fillText(e/4*(o/1e3),...s(186,t)))}n.lineCap=`round`,d(120,230,u,7,`rgba(0,0,0,.45)`),d(124,230,u,4.5,`#f0c45a`),n.fillStyle=`#fff`,n.font=`500 112px ${u3}`,n.fillText(Math.round(t.kmh),288,284),n.font=`500 25px ${u3}`,n.fillStyle=`rgba(255,255,255,.8)`,n.fillText(`km/h`,288,348),n.fillStyle=u*l>.92?`#ff5a40`:`#f0c45a`,n.font=`600 62px ${u3}`,n.fillText(t.reverse?`R`:t.spec.cyl?t.gear:`D`,288,408),n.lineWidth=6;for(let[e,r,i]of[[t.thr,`#e9f0ee`,196],[t.brk,`#e8442e`,210]])n.strokeStyle=`rgba(255,255,255,.2)`,n.beginPath(),n.moveTo(218,280+i),n.lineTo(358,280+i),n.stroke(),e>.02&&(n.strokeStyle=r,n.beginPath(),n.moveTo(218,280+i),n.lineTo(218+140*e,280+i),n.stroke());{let e=Math.PI*.72,r=Math.PI*1.86,i=t.nos;n.lineCap=`round`,n.lineWidth=15,n.strokeStyle=`rgba(10,20,26,.6)`,n.beginPath(),n.arc(280,280,262,e,r),n.stroke(),n.lineWidth=11,n.strokeStyle=`rgba(255,255,255,.22)`,n.beginPath(),n.arc(280,280,262,e,r),n.stroke(),i>.01&&(n.strokeStyle=t.nit>.1?`#dff6ff`:i>.08?`#3fc1ff`:`#e8442e`,n.beginPath(),n.arc(280,280,262,e,e+(r-e)*i),n.stroke()),n.fillStyle=t.nit>.1?`#dff6ff`:`#7fd4ff`,n.font=`600 31px ${u3}`,n.fillText(this.touch?`NITRO`:`NITRO · Shift`,288,526)}let p=this.map,[m,h]=this.mp(t.pos.x,t.pos.z);p.clearRect(0,0,420,420),p.save(),p.beginPath(),p.arc(210,210,186,0,7),p.fillStyle=`#121a1c`,p.fill(),p.clip(),p.translate(210,256),p.rotate(t.yaw),p.scale(1.75,1.75),p.translate(-m,-h),p.drawImage(this.base,0,0);let g=this.t;p.strokeStyle=`#f0c45a`,p.lineWidth=4.2,p.lineJoin=`round`,p.beginPath(),p.moveTo(m,h);for(let e=2;e<200;e+=3){let n=g.wrap(t.idx+e);p.lineTo(...this.mp(g.x[n],g.z[n]))}p.stroke();for(let n of e.cars)if(n.v!==t){let e=this.mp(n.v.pos.x,n.v.pos.z);p.fillStyle=`#10181a`,p.beginPath(),p.arc(...e,5,0,7),p.fill(),p.fillStyle=`#7fe0d0`,p.beginPath(),p.arc(...e,3.4,0,7),p.fill()}p.restore(),p.strokeStyle=`rgba(255,255,255,.55)`,p.lineWidth=2,p.beginPath(),p.arc(210,210,186,0,7),p.stroke();for(let e=0;e<24;e++){let n=t.yaw+e/24*6.283,r=e%6?7:13;p.beginPath(),p.moveTo(210+Math.cos(n)*186,210+Math.sin(n)*186),p.lineTo(210+Math.cos(n)*(186-r),210+Math.sin(n)*(186-r)),p.stroke()}let _=t.yaw-Math.PI/2,v=210+Math.cos(_)*186,y=210+Math.sin(_)*186;if(p.fillStyle=`#0c1416`,p.beginPath(),p.arc(v,y,16,0,7),p.fill(),p.stroke(),p.fillStyle=`#fff`,p.font=`600 19px ${u3}`,p.textAlign=`center`,p.textBaseline=`middle`,p.fillText(`B`,v,y+1),p.fillStyle=`#fff`,p.strokeStyle=`rgba(0,0,0,.6)`,p.lineWidth=3,p.beginPath(),p.moveTo(210,232),p.lineTo(226,274),p.lineTo(210,264),p.lineTo(194,274),p.closePath(),p.stroke(),p.fill(),this.f%6==1){let e=this.dmg,n=t.zones,r=e=>e<.06?`rgba(255,255,255,.6)`:`hsl(${46-46*X(e*1.3,0,1)},90%,58%)`;e.clearRect(0,0,90,150);let i=(t,n,i,a,o,s=4)=>{e.fillStyle=r(o),e.beginPath(),e.roundRect(t,n,i,a,s),e.fill()};i(20,8,50,26,n.front,12),i(24,38,42,16,n.engine),i(16,58,12,48,n.left),i(62,58,12,48,n.right),i(32,58,26,48,t.damage*.8),i(20,110,50,28,n.rear,9),c3(`#dmgpct`).textContent=Math.round((1-t.damage)*100)+`%`}if(c3(`#pos`).textContent=e.pos,c3(`#posn`).textContent=` / `+e.cars.length,c3(`#lap`).textContent=e.laps===`∞`?e.lap:`${X(e.lap,1,e.laps)}/${e.laps}`,c3(`#time`).textContent=(e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${(e%60).toFixed(1).padStart(4,`0`)}`)(Math.max(0,e.time)),c3(`#best`).textContent=l3(e.best),this.f%12==1){let n=e.cars.find(e=>e.v===t),r=e.laps===`∞`?g.length-t.q.s:Math.max(0,(e.laps*g.n-n.prog)*e.ds),i=e.laps===`∞`?g.length:e.laps*g.length;c3(`#goal`).textContent=e.lap>=e.laps?`Về đích`:`Vạch đích`,c3(`#dist`).textContent=(r/1e3).toFixed(1).replace(`.`,`,`)+` km`,c3(`#prog`).style.width=X(100-r/i*100,0,100)+`%`}this.f%20==1&&c3(`#rank`).replaceChildren(...e.order.map((n,r)=>{let i=document.createElement(`li`);n.v===t&&(i.className=`me`);let a=document.createElement(`b`),o=document.createElement(`span`),s=document.createElement(`i`);return a.textContent=r+1,o.textContent=n.name,s.textContent=n.done?l3(n.done):r?`+`+((e.order[0].prog-n.prog)*e.ds/Math.max(12,n.v.vf)).toFixed(1):``,i.append(a,o,s),i}))}msg(e,t=1200,n=``){let r=c3(`#msg`);r.textContent=e,r.className=`on `+n,clearTimeout(this.mt),this.mt=setTimeout(()=>r.className=``,t)}toast(e){let t=c3(`#note`);t.textContent=e,clearTimeout(this.tt),this.tt=setTimeout(()=>t.textContent=``,2200)}skill(e,t,n){c3(`#skill`).className=`on`,c3(`#sname`).textContent=e,c3(`#spts`).textContent=Math.round(t).toLocaleString(`vi-VN`),n!=null&&(c3(`#stotal`).textContent=Math.round(n).toLocaleString(`vi-VN`)),clearTimeout(this.st),this.st=setTimeout(()=>c3(`#skill`).className=``,1100)}},f3=e=>document.querySelector(e),p3=class{constructor(e,t){this.on=!1,this.onEnable=t,this.reset(),/\.netlify\.app$/.test(location.hostname)&&document.documentElement.classList.add(`badge`),matchMedia(`(hover: none) and (pointer: coarse)`).matches&&this.enable(),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.enable()},!0),addEventListener(`keydown`,()=>{this.lastKey=performance.now()});let n=f3(`#steer`),r=f3(`#pad`),i=f3(`#pad i`),a=null,o=0;n.addEventListener(`pointerdown`,e=>{a===null&&(e.preventDefault(),a=e.pointerId,n.setPointerCapture(a),o=e.clientX,r.style.left=X(e.clientX,100,innerWidth*.46)+`px`,r.style.top=X(e.clientY,60,innerHeight-50)+`px`,r.classList.add(`on`))}),n.addEventListener(`pointermove`,e=>{if(e.pointerId!==a)return;let t=e.clientX-o;Math.abs(t)>74&&(o+=t-Math.sign(t)*74,t=Math.sign(t)*74);let n=t/74;this.steer=Math.abs(n)<.05?0:-Math.sign(n)*Math.abs(n)**1.25,i.style.transform=`translateX(${t}px)`});let s=e=>{e.pointerId===a&&(a=null,this.steer=0,i.style.transform=``,r.classList.remove(`on`))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,s);for(let e of document.querySelectorAll(`#touch button[data-k]`)){let t=e.dataset.k,n=n=>{this[t]=n,e.classList.toggle(`on`,!!n)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),n(1)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,()=>n(0))}for(let t of document.querySelectorAll(`#touch button[data-a]`))t.addEventListener(`click`,()=>e(t.dataset.a));for(let e of[`contextmenu`,`gesturestart`,`dblclick`])document.addEventListener(e,e=>{this.on&&e.preventDefault()})}enable(){this.on||(this.on=!0,document.documentElement.classList.add(`touch`),this.onEnable?.())}reset(){this.steer=this.gas=this.brake=this.hand=this.nitro=0,document.querySelectorAll(`#touch button.on`).forEach(e=>e.classList.remove(`on`))}},Q=e=>document.querySelector(e),m3=new URLSearchParams(location.search),$=Object.assign({car:0,map:0,color:null,laps:2,ai:`normal`,dmg:2,v2:0,autogas:1,quality:null,gear:`auto`,view:`chase`,line:!0,vol:.8},JSON.parse(localStorage.getItem(`apex-rush`)||`{}`)),h3=()=>localStorage.setItem(`apex-rush`,JSON.stringify($));$.v2||($.v2=1,$.car=t4.findIndex(e=>e.classic),$.map=gv.findIndex(e=>e.lake),$.color=null),$.car=X($.car|0,0,t4.length-1),$.map=X($.map|0,0,gv.length-1);var g3;try{g3=new av(Q(`#c`))}catch(e){throw Q(`#menu`).hidden=!0,Q(`#load`).hidden=!1,Q(`#lname`).textContent=`Không chạy được`,Q(`#ldesc`).textContent=`Trình duyệt chưa bật WebGL 2. Hãy bật tăng tốc phần cứng hoặc dùng Chrome/Edge bản mới.`,e}if(!E0[$.quality]){let e=g3.r.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``,r=matchMedia(`(pointer: coarse)`).matches,i=Math.min(screen.width,screen.height)>=740;$.quality=r?i&&/Apple/i.test(n)?`medium`:`low`:/RTX|RX \d{4}|Apple M|Arc/i.test(n)?`high`:/SwiftShader|Basic Render/i.test(n)?`low`:`medium`}g3.setQuality($.quality);var _3=new r3;_3.vol=$.vol;var v3=new d3,y3=new wf(60,innerWidth/innerHeight,.25,9e3),b3=`menu`,x3=null,S3=null,C3=[`Minh`,`Lan`,`Khoa`,`Vy`,`Tuấn`,`Hà`,`Phúc`],w3=new Set,T3=new Set,E3=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`Tab`,`ShiftLeft`,`ShiftRight`];addEventListener(`keydown`,e=>{(b3===`race`||b3===`pause`)&&(E3.includes(e.code)&&e.preventDefault(),e.repeat||(w3.add(e.code),T3.add(e.code),i6(e.code)))}),addEventListener(`keyup`,e=>w3.delete(e.code)),addEventListener(`blur`,()=>{w3.clear(),b3===`race`&&a6(!0)});var e6=new p3(e=>i6(e),()=>{v3.touch=!0,b3===`menu`&&S3&&l6()});v3.touch=e6.on;var t6=null,n6=null;Q(`#c`).addEventListener(`pointerdown`,e=>{t6=[e.clientX,e.clientY],n6=e.pointerId,Q(`#c`).setPointerCapture(e.pointerId)});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{e.pointerId===n6&&(t6=null)});addEventListener(`pointermove`,e=>{if(!t6||e.pointerId!==n6)return;let t=e.clientX-t6[0],n=e.clientY-t6[1];if(t6=[e.clientX,e.clientY],b3===`race`&&x3){let e=x3.rig.orbit;e.x-=t*.006,e.y=X(e.y+n*.004,-.6,1.3),e.t=2.5}else S3&&(S3.a-=t*.008,S3.e=X(S3.e+n*.003,.02,.7),S3.idle=4)}),addEventListener(`wheel`,e=>{b3===`race`&&x3&&(x3.rig.zoom=X(x3.rig.zoom*(1+Math.sign(e.deltaY)*.07),.45,1.25))},{passive:!0});var r6={b:[]};function i6(e){if(e===`Escape`||e===`KeyP`){b3===`race`?a6(!0):b3===`pause`&&a6(!1);return}if(b3!==`race`)return;let t=x3;if(e===`KeyC`&&(t.rig.next(),$.view=t.rig.id,h3(),v3.toast(`Góc nhìn: `+a3[t.rig.i].n)),/^Digit[1-9]$/.test(e)&&(t.rig.set(a3[e[5]-1].id),$.view=t.rig.id,h3(),v3.toast(`Góc nhìn: `+a3[t.rig.i].n)),e===`KeyR`){let e=t.player,n=e.idx;e.place(n,X(e.q.d,-2,2)),e.ghost=2,t.rig.snap=!0,v3.toast(`Đã đặt xe về đường`)}e===`KeyG`&&($.line=!$.line,h3(),v3.toast($.line?`Bật vạch gợi ý`:`Tắt vạch gợi ý`)),e===`KeyL`&&(t.lights=!t.lights),e===`KeyT`&&(t.auto=!t.auto,v3.toast(t.auto?`Máy đang lái hộ`:`Bạn cầm lái`)),e===`KeyM`&&($.vol=$.vol?0:.8,_3.setVol($.vol),Q(`#vol`).value=$.vol,h3(),v3.toast($.vol?`Bật âm thanh`:`Tắt âm thanh`)),e===`KeyF`&&(t.player.repair(),v3.toast(`Đã sửa xe`))}function a6(e){e6.reset(),e&&b3===`race`?(b3=`pause`,Q(`#touch`).hidden=!0,Q(`#pause`).hidden=!1,Q(`#resume`).focus(),_3.update(x3.player,1,0,!1)):!e&&b3===`pause`&&(b3=`race`,Q(`#pause`).hidden=!0,Q(`#touch`).hidden=!e6.on)}function o6(e){$.car=(e+t4.length)%t4.length;let t=t4[$.car];if(!T2(t)){Q(`#cname`).textContent=t.name,Q(`#ckind`).textContent=`Đang tải mẫu xe…`;let e=$.car;E2(t).then(()=>{$.car===e&&b3===`menu`&&o6(e)},t=>{console.warn(t),$.car===e&&b3===`menu`&&(Q(`#ckind`).textContent=`Không tải được mẫu xe. Kiểm tra mạng rồi chọn lại.`)});return}S3.car&&(S3.s.remove(S3.car.root),S3.car.dispose());let n=S3.car=u4(t,{color:$.color??t.color,player:!0});n.lights(!1,!1,!0),n.root.position.z=0,S3.s.add(n.root),Q(`#cname`).textContent=t.name,Q(`#ckind`).textContent=`${$.car+1}/${t4.length} · ${t.kind} · ${Math.round(t.power*1.36).toLocaleString(`vi-VN`)} mã lực`,Q(`#stats`).replaceChildren(...[`Tốc độ`,`Bám đường`,`Độ linh hoạt`].map((e,n)=>{let r=document.createElement(`div`),i=document.createElement(`span`),a=document.createElement(`i`);return i.textContent=e,a.style.setProperty(`--v`,t.stats[n]),r.append(i,a),r})),s6(),h3()}function s6(){let e=$.color??t4[$.car].color;Q(`#paints`).replaceChildren(...n4.map(t=>{let n=document.createElement(`button`);return n.style.background=`#`+t.toString(16).padStart(6,`0`),n.className=t===e?`on`:``,n.ariaLabel=`Màu `+t.toString(16),n.onclick=()=>{$.color=t,S3.car.M.paint.color.set(t),s6(),h3()},n}))}function c6(){Q(`#maps`).replaceChildren(...gv.map((e,t)=>{let n=document.createElement(`button`);n.style.backgroundImage=`url(./thumbs/${e.id}.jpg?v=3)`,n.className=t===$.map?`on`:``,n.setAttribute(`role`,`radio`),n.ariaChecked=t===$.map;let r=document.createElement(`span`),i=document.createElement(`small`);return r.textContent=e.name,i.textContent=e.tag,r.append(i),n.append(r),n.onclick=()=>{$.map=t,c6(),h3()},n.ondblclick=()=>d6(),n}))}function l6(){let e=(e,t,n)=>{let r=document.createElement(`label`),i=document.createElement(`select`);r.textContent=t,i.id=`o-`+e;for(let[t,r]of n){let n=document.createElement(`option`);n.value=t,n.textContent=r,n.selected=String($[e])===String(t),i.append(n)}return i.onchange=()=>{$[e]=typeof $[e]==`number`?+i.value:i.value,e===`quality`&&g3.setQuality($.quality),h3()},r.append(i),r},t=document.createElement(`button`);t.id=`go`,t.textContent=`VÀO ĐUA`,t.onclick=()=>d6(),Q(`#opts`).replaceChildren(e(`laps`,`Số vòng`,[[1,`1 vòng`],[2,`2 vòng`],[3,`3 vòng`],[5,`5 vòng`]]),e(`ai`,`Đối thủ`,[[`none`,`Chạy tự do`],[`easy`,`Dễ`],[`normal`,`Vừa`],[`hard`,`Khó`]]),e(`dmg`,`Hư hỏng`,[[2,`Như thật`],[1,`Chỉ hình ảnh`],[0,`Tắt`]]),e(`gear`,`Hộp số`,[[`auto`,`Tự động`],[`manual`,`Số tay (Q/E)`]]),...e6.on?[e(`autogas`,`Ga`,[[1,`Tự động`],[0,`Giữ nút GA`]])]:[],e(`quality`,`Đồ họa`,Object.entries(E0).map(([e,t])=>[e,t.label])),t)}Q(`#prev`).onclick=()=>o6($.car-1),Q(`#next`).onclick=()=>o6($.car+1),document.addEventListener(`visibilitychange`,()=>{document.hidden?(b3===`race`&&a6(!0),_3.ac?.suspend()):_3.ac?.resume()}),addEventListener(`resize`,()=>{e6.on&&innerHeight>innerWidth&&b3===`race`&&a6(!0)}),Q(`#c`).addEventListener(`webglcontextlost`,e=>{e.preventDefault(),b3=`error`,Q(`#load`).hidden=!1,Q(`#lname`).textContent=`Hết bộ nhớ đồ họa`,Q(`#ldesc`).textContent=`Hãy tải lại trang và chọn đồ họa Thấp.`,$.quality=`low`,h3()});var u6=()=>new Promise(e=>setTimeout(e,16));async function d6(){if(b3===`load`)return;b3=`load`;try{_3.start()}catch(e){console.warn(`Không mở được âm thanh`,e)}let e=gv[$.map];Q(`#load`).hidden=!1,Q(`#lname`).textContent=e.name,Q(`#ldesc`).textContent=e.desc;for(let e of[`#menu`,`#pause`,`#result`,`#hud`,`#touch`])Q(e).hidden=!0;e6.on&&function(){let e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen({navigationUI:`hide`}).then(()=>screen.orientation?.lock?.(`landscape`)).catch(()=>{})}();let t=performance.now(),n=window.__load=[],r=async(e,r)=>{n.push([r,Math.round(performance.now()-t)]),Q(`#lbar`).style.width=e+`%`,Q(`#lstep`).textContent=r,await u6()};await r(4,`Dọn map cũ`),f6(),await r(8,`Vẽ đường đua`);try{let t=new pi,n={gfx:g3,scene:t,map:e,updaters:[],dispose:[],colliders:new Cy};n.track=new vv(e),ey(g3.q.aniso),g3.setSSR(e.wet),g3.grade(e.grade),await r(18,`Dựng địa hình`),n.terrain=new yv(n.track),await r(32,`Vẽ bầu trời`),n.sky=xv(g3,t,e),await r(42,`Trải mặt đường`),sy(n),await r(56,`Trồng cây, dựng nhà`),f2(n),await r(76,`Đưa xe ra vạch`);let i={ctx:n,scene:t,map:e,cars:[],inp:{steer:0,throttle:0,brake:0,hand:0,shift:0},t:0,count:3.8,laps:$.laps,best:null,lapT:0,lights:!!e.sky.night||e.id===`pass`,auto:m3.has(`auto`),skill:0,chain:0,free:$.ai===`none`},a=i.free?0:g3.q.ai,o={easy:.82,normal:.94,hard:1.04,none:.9}[$.ai],s=e=>e===a?t4[$.car]:t4[($.car+1+e)%t4.length];await Promise.all(Array.from({length:a+1},(e,t)=>E2(s(t))));for(let e=0;e<=a;e++){let c=e===a,l=s(e),u=u4(l,{color:c?$.color??l.color:e<5?l.color:n4[(e*5+3)%n4.length],player:c,low:!c}),d=new y4(n,l,u);t.add(u.root),d.place(-4-e*3,e%2?-2.4:2.4),d.ghost=0,d.manual=c&&$.gear===`manual`,d.assist=+!!c,c||(d.powerK=.92+.05*(o-.8)*5);let f={v:d,name:c?`Bạn`:C3[e%7],ai:new w4(d,c?.92:o*(1+(a-e)*.006),e+1),prog:-4-e*3,last:d.idx,lap:0,done:0};f.ai.nitro=!c&&$.ai!==`easy`,i.cars.push(f),c&&(i.me=f,i.player=n.player=d),await r(76+e/(a+1)*14,`Đưa xe ra vạch`)}i.order=[...i.cars],n.fx=i.fx=new n3(n);for(let e of i.cars)e.v.onImpact=p6;if(n.onBreak=(e,t,n)=>{i.fx.breakProp(e,t,n),e===i.player&&(_3.burst(`bandpass`,700,1,.4,.15,200),i.rig.shake=Math.max(i.rig.shake,.25),m6(`Phá chướng ngại`,50))},e.sky.night){let e=new Ef(0xe8f0ff,900,95,.52,.65,1.7);i.spot=e,t.add(e,e.target);let n=new tp(0xffa860,0,24,1.4);i.lamp=n,t.add(n)}g3.q.mirror&&(i.mrt=new Tn(g3.q.mirror>2?256:384,g3.q.mirror>2?60:90,{type:g}),i.mcam=new wf(22,384/90,.3,700),i.player.model.interior.mirror.map=i.mrt.texture,i.player.model.interior.mirror.color.set(0xffffff),i.player.model.interior.mirror.needsUpdate=!0),i.rig=new s3(y3,n),i.rig.set(m3.get(`view`)||$.view),x3=i,v3.setTrack(n.track,n.terrain,e),_3.engine(t4[$.car].cyl),await r(92,`Biên dịch shader`);for(let e of i.cars)e.v.sync();i.rig.update(.016,i.player),n.updaters.forEach(e=>e(0,y3)),n.sky.update(i.player.pos),g3.r.compile(t,y3),g3.render(t,y3,0),await r(100,`Sẵn sàng`),Q(`#load`).hidden=!0,Q(`#hud`).hidden=!1,Q(`#touch`).hidden=!e6.on,e6.reset(),document.body.className=`race`,document.documentElement.classList.toggle(`autogas`,!!$.autogas),b3=`race`,g3.acc=g3.cnt=0,i.cn=4}catch(e){console.error(e),Q(`#lstep`).textContent=`Không tải được map: `+e.message+`. Tải lại trang để thử lại.`,b3=`error`}}function f6(){if(!x3)return;_3.stopEngine();let e=x3;x3=null,e.scene.traverse(e=>{e.geometry?.dispose();for(let t of[].concat(e.material??[])){for(let e of[`map`,`emissiveMap`])t[e]?.dispose();t.dispose()}e.isInstancedMesh&&e.dispose()}),e.cars.forEach(e=>e.v.model.dispose()),e.ctx.dispose.forEach(e=>e()),e.ctx.sky.dispose(),e.mrt?.dispose()}function p6(e,t,n,r,i,a,o){let s=x3;if(!s)return;let c=e===s.player,l=c||e.pos.distanceToSquared(y3.position)<25600;c&&a>1&&(s.rig.shake=Math.max(s.rig.shake,X(a/14,.12,1.3)),s.hit=Math.max(s.hit??0,X((a-3)/14,0,1)),a>2.5&&(s.chain=0));let u=s.t+s.count;if(a<1.6){if(l&&Math.random()<.3&&(Math.hypot(e.vel.x,e.vel.z)>6&&o!==`snowbank`&&s.fx.spark(t,e.pos.y+.45,n,e.vel.x,e.vel.z,1+(Math.random()*3|0)),c&&_3.scrape(.06)),Math.abs(u-(e.scT??0))<.12)return;e.scT=u}if(!l&&a<6)return;let d=function(e,t,n,r,i,a,o,s,c){if(!s)return{lost:[]};let{p:l,n:u}=e.local(t,n,r,i),d=e.model,f=e.spec,p=[];if(a<1.6)return d.scrape(l,.5,.05),{lost:p};l.y=o===`tree`?.55:o===`rail`?.6:.46,d.dent(l,u,a*(o===`tree`?1.25:1)),o!==`tree`&&Math.abs(u.x)>.6&&d.scrape(l,.9,.35);let m=X((a-2.5)*.017,0,.5),h=l.z>f.zf*.75,g=l.z<f.zr*.75,_=h?`front`:g?`rear`:l.x>0?`left`:`right`,v=e.zones;if(v[_]=X(v[_]+m,0,1),_===`front`&&s>1&&(v.engine=X(v.engine+m*.55,0,1)),(h||g)&&Math.abs(u.x)>.7){let e=l.x>0?`left`:`right`;v[e]=X(v[e]+m*.5,0,1)}if(s<2)for(let e of d.wheels)e.toe*=.2;let y=t=>{let n=d.lose(t);n&&(p.push(t),c?.debris(n,e))};return a>5&&!g&&Math.abs(l.x)>f.W*.6&&y(l.x>0?`mirrorL`:`mirrorR`),h&&a>6.5&&(d.lost.add(l.x>0?`headL`:`headR`),Math.abs(l.x)<.35&&a>11&&(d.lost.add(`headL`),d.lost.add(`headR`)),c?.glass(e,l,10)),v.front>.3&&d.hood<.12&&(d.hood=.12),v.front>.5&&a>6&&y(`fbump`),v.front>.78&&a>8&&y(`hood`),v.rear>.28&&a>6&&y(`wing`),v.rear>.48&&a>6&&y(`rbump`),(_===`left`||_===`right`)&&a>8&&y(`skirt`),d.interior&&(a>12||v.front>.45)&&!d.interior.crack.visible&&(d.interior.crack.visible=!0,c?.glass(e,l,16)),{lost:p}}(e,t,n,r,i,a,o,$.dmg|0,s.fx);if(a>1.8&&l){s.fx.impact(e,t,n,a,o);let r=e.pos.distanceTo(y3.position);(c||r<60)&&_3.crash(a*(c?1:.6/(1+r*.05)),c&&a>7)}c&&d.lost.length&&v3.toast({fbump:`Rơi cản trước`,rbump:`Rơi cản sau`,wing:`Gãy cánh gió`,hood:`Bay nắp capo`,skirt:`Rơi ốp sườn`,mirrorL:`Gãy gương trái`,mirrorR:`Gãy gương phải`}[d.lost[d.lost.length-1]])}function m6(e,t){let n=x3;n.player.nos=Math.min(1,n.player.nos+t/1600),n.auto||n.me.done||(n.skill+=t,v3.skill(e,t,n.skill))}function h6(){let e=x3,t=e.order.indexOf(e.me)+1;v3.msg(`VỀ ĐÍCH`,2200),_3.tone(520,.2,.25),setTimeout(()=>_3.tone(780,.5,.25),180),e.rig.set(`tv`),setTimeout(()=>{if(x3!==e)return;Q(`#rtitle`).textContent=t===1?`Bạn thắng!`:`Bạn về thứ ${t}`;let n=t=>t.done||e.t+(e.laps*e.ctx.track.n-t.prog)*e.ctx.track.ds/45;Q(`#rlist`).replaceChildren(...[...e.cars].sort((e,t)=>n(e)-n(t)).map((t,n)=>{let r=document.createElement(`li`);t===e.me&&(r.className=`me`);let i=document.createElement(`b`),a=document.createElement(`span`),o=document.createElement(`span`);return i.textContent=n+1,a.textContent=`${t.name} – ${t.v.spec.name}`,o.textContent=t.done?l3(t.done):`đang chạy`,r.append(i,a,o),r})),Q(`#rinfo`).textContent=`Vòng nhanh nhất ${l3(e.best)} · Điểm kỹ năng ${Math.round(e.skill).toLocaleString(`vi-VN`)} · Thân xe còn ${Math.round((1-e.player.damage)*100)}%`,Q(`#result`).hidden=!1,Q(`#touch`).hidden=!0,Q(`#again`).focus()},2600)}var g6=new W,_6=new W,v6=performance.now();function y6(e,t){t||requestAnimationFrame(y6);let n=(e-v6)/1e3;v6=e;let r=X(n,.001,.1);b3===`menu`?(function(e){let t=S3;t.idle=Math.max(0,t.idle-e),t.idle||(t.a+=e*.12);let n=t.c;n.aspect=g3.w/g3.h;let r=n.aspect<1.4?10:7.4;n.position.set(Math.sin(t.a)*Math.cos(t.e)*r,.55+Math.sin(t.e)*r,Math.cos(t.a)*Math.cos(t.e)*r),n.lookAt(0,.42,0),n.setViewOffset(g3.w,g3.h,-g3.w*.1,g3.h*.1,g3.w,g3.h),n.updateProjectionMatrix(),g3.render(t.s,n,e)}(r),n<.5&&g3.adapt(n,!0)):x3&&(b3===`race`||b3===`pause`)&&(y3.aspect=g3.w/g3.h,y3._a!==y3.aspect&&(y3._a=y3.aspect,y3.updateProjectionMatrix()),b3===`race`&&(iy.value+=r,function(e){let t=x3,n=t.ctx.track,r=t.count<=0,i=t.cars.map(e=>e.v),a=X(Math.ceil(e*120),1,10),o=Math.min(e,.085)/a;if(!r){Math.ceil(t.count),t.count-=e;let n=Math.ceil(t.count);n!==t.cn&&n<=3&&(t.cn=n,n>0?(v3.msg(n,800),_3.tone(440,.22,.25)):(v3.msg(`XUẤT PHÁT`,900),_3.tone(880,.5,.3)))}let s=function(e){let t=(...e)=>e.some(e=>w3.has(e)),n=x3.inp;n.shift=0;let r=+!!t(`KeyA`,`ArrowLeft`)-!!t(`KeyD`,`ArrowRight`),i=+!!t(`KeyW`,`ArrowUp`),a=+!!t(`KeyS`,`ArrowDown`),o=+!!t(`Space`),s=!1;T3.has(`KeyE`)&&(n.shift=1),(T3.has(`ControlLeft`)||T3.has(`KeyQ`))&&(n.shift=-1);let c=navigator.getGamepads?.()[0];if(c?.connected){let e=c.axes[0]??0,t=Math.abs(e)<.08?0:(e-Math.sign(e)*.08)/.92;t&&(r=-Math.sign(t)*Math.abs(t)**1.5,s=!0);let l=e=>c.buttons[e]?.value??0,u=e=>{let t=l(e)>.5,n=t&&!r6.b[e];return r6.b[e]=t,n};i=Math.max(i,l(7)),a=Math.max(a,l(6)),o=Math.max(o,l(0)),u(3)&&i6(`KeyC`),u(2)&&i6(`KeyR`),u(9)&&i6(`Escape`),u(5)&&(n.shift=1),u(4)&&(n.shift=-1);let d=c.axes[2]??0,f=c.axes[3]??0;(Math.abs(d)>.15||Math.abs(f)>.15)&&(x3.rig.orbit.x=-d*2.6,x3.rig.orbit.y=f*.6,x3.rig.orbit.t=.1)}return e6.on&&(e6.steer&&(r=e6.steer,s=!0),e6.brake&&(a=1),e6.hand&&(o=1),e6.gas||$.autogas&&!e6.brake&&!a)&&(i=1),n.nitro=!!e6.nitro||t(`ShiftLeft`,`ShiftRight`,`KeyN`)||c?.connected&&(c.buttons[1]?.value??0)>.5,n.steer=r,n.throttle=i,n.brake=a,n.hand=o,n.analog=s,n}(t.player);t.order.indexOf(t.me),(t.auto||t.me.done)&&Object.assign(s,t.me.ai.update(e,i)),r||(t.player.idle=!0);for(let r of t.cars)if(r!==t.me){let a=(r.prog-t.me.prog)*n.ds;r.ai.update(e,i,$.ai===`hard`?0:X(-a/2600,-.05,.03))}for(let e=0;e<a;e++){for(let n of t.cars){let i=n===t.me?s:n.ai.inp;r?n.v.step(o,i):(n.v.rpm=sv(n.v.rpm,.12+(n===t.me?i.throttle:.5+.3*Math.sin(t.count*9+n.prog))*.72,7,o),n.v.thr=i.throttle),e===0&&(s.shift=0)}if(r)for(let e=0;e<i.length;e++)for(let t=e+1;t<i.length;t++)C4(i[e],i[t])}if(r){t.t+=e;for(let e of t.cars){let r=e.v.idx-e.last;r>n.n/2&&(r-=n.n),r<-n.n/2&&(r+=n.n),Math.abs(r)<90&&(e.prog+=r),e.last=e.v.idx;let i=Math.floor(e.prog/n.n);if(i>e.lap){e.lap=i;let n=t.t-(e.lt??0);e.lt=t.t,e===t.me&&(t.best=Math.min(t.best??1e9,n),(i<t.laps||t.free)&&v3.msg(i===t.laps-1?`VÒNG CUỐI  `+l3(n):`Vòng `+i+`  `+l3(n),2200,`sm`),_3.tone(660,.15,.2)),!t.free&&i>=t.laps&&!e.done&&(e.done=t.t,e===t.me&&h6())}}t.order.sort((e,t)=>e.done&&t.done?e.done-t.done:e.done?-1:t.done?1:t.prog-e.prog);let r=t.player,i=Math.hypot(r.vf,r.vl);Math.abs(r.beta)>.2&&i>12&&r.off<.5&&!r.air?(t.dr=(t.dr??0)+e*i*Math.abs(r.beta)*14,t.dr>40&&v3.skill(`Drift`,t.dr)):t.dr&&=(t.dr>40&&m6(`Drift`,t.dr),0),r.air?t.air=(t.air??0)+e:(t.air>.45&&m6(`Bay`,t.air*400),t.air=0);for(let e of t.cars)e!==t.me&&e.v.pos.distanceTo(r.pos)<3.1&&Math.abs(r.vf-e.v.vf)>7&&!(e.nm>t.t)&&(e.nm=t.t+4,m6(`Vượt sát`,120));t.wr=r.vf>6&&Math.cos(r.yaw-Math.atan2(n.tx[r.idx],n.tz[r.idx]))<-.4?(t.wr??0)+e:0,t.wr>1.2&&v3.msg(`NGƯỢC CHIỀU`,500,`sm`),Math.abs(r.q.d)>220||r.pos.y<(t.map.sea?-1.2:t.map.water!==void 0&&!t.map.ice?t.map.water-1.6:-1e9)?i6(`KeyR`):Math.abs(r.q.d)>45&&!(t.ht>t.t)&&(t.ht=t.t+6,v3.toast(`Nhấn R để về đường`))}}(r),function(e){let t=x3,n=t.player,r=t.ctx,i=g3.mOut.uniforms;for(let n of t.cars){let r=n.v.pos.distanceToSquared(y3.position)<16900;n.v.sync(),n.v.model.lights(n.v.brk>.1,n.v.reverse,t.lights),n.v.model.setFlame(n.v.nit,iy.value),t.fx.car(n.v,e,r)}n.nit>.3&&!t.nb?(t.nb=1,_3.burst(`bandpass`,700,.8,.6,.35,2600),t.rig.shake=Math.max(t.rig.shake,.3)):n.nit<.1&&(t.nb=0),n.shifted&&=(_3.shift(),n.shifted>0&&n.rpm>.8&&_3.pop(),0),n.landed&&=(t.rig.shake=Math.max(t.rig.shake,X(n.landed/9,0,.9)),_3.burst(`lowpass`,300,.7,X(n.landed/10,.1,.7),.2,70),0),t.rig.update(e,n,w3.has(`KeyB`)),y3.updateMatrixWorld(),t.fx.update(e),r.updaters.forEach(t=>t(e,y3)),g6.set(0,0,-30).applyQuaternion(y3.quaternion).add(n.pos),r.sky.update(g6);{let a=+(r.track.zone[n.idx]===2);if(t.tk=sv(t.tk??a,a,2.2,e),r.tun){i.expo.value=t.map.exposure*(1+.42*t.tk);for(let n of t.cars){let i=r.track.zone[n.v.idx]===2?.22:1;n.el=sv(n.el??i,i,3,e),n.v.model.envLit(t.scene.environment,t.scene.environmentIntensity*n.el)}}}if((t.rig.inside||t.f++%6==0)&&n.model.interior.update({steer:n.steer/.62*X(1+Math.abs(n.vf)/26,1,4),kmh:n.kmh,rpm:n.rpm,gear:n.reverse?`R`:n.spec.cyl?n.gear:`D`,pos:t.order.indexOf(t.me)+1,lap:`${X(t.me.lap+1,1,t.laps)}/${t.laps}`,time:l3(t.t).slice(0,-2),dmg:n.damage,nos:n.nos}),n.model.interior.lamp.intensity=t.map.sky.night?.4:.55,r.line.visible=$.line&&!t.me.done,r.line.material.uniforms.sp.value=n.vf/Math.sqrt(n.spec.grip*(1+d4))/1.03,r.line.material.uniforms.s0.value=n.q.s,r.line.material.uniforms.gain.value=t.map.sky.night?.9:1.3,t.spot){n.world(0,n.spec.zN-.1,_6),t.spot.position.set(_6.x,n.pos.y+.75,_6.z),n.world(n.steer*14,26,_6),t.spot.target.position.set(_6.x,n.pos.y-.6,_6.z);let e=(n.model.lost.has(`headL`)?0:.5)+(n.model.lost.has(`headR`)?0:.5);t.spot.intensity=t.lights?900*e:0;let i=Math.floor(n.q.s/30)*30+15,a=r.track.wrap(Math.round(i/r.track.ds)),o=n.q.d>0?1:-1;t.lamp.position.set(r.track.x[a]+r.track.lx[a]*o*6,r.track.y[a]+7.5,r.track.z[a]+r.track.lz[a]*o*6),t.lamp.intensity=120}g6.copy(r.sky.dir).multiplyScalar(5e3).add(y3.position).project(y3);let a=y3.getWorldDirection(_6).dot(r.sky.dir);if(i.sun.value.set(g6.x*.5+.5,g6.y*.5+.5),i.sunVis.value=t.map.sky.night?0:X((a-.45)*2.2,0,1)*(t.map.lake?.14:.6)*(t.rig.inside?.45:1),i.blur.value=t.rig.id===`tv`||t.rig.id===`drone`?0:X((Math.abs(n.vf)-32)/60,0,1)*(t.rig.inside?.06:.11)+n.nit*(t.rig.inside?.04:.09),t.hit=Math.max(0,(t.hit??0)-e*1.6),i.hit.value=t.hit,t.mrt&&t.rig.inside&&(t.mf=(t.mf??0)+1)%g3.q.mirror===1){n.world(0,-1.2,_6),t.mcam.position.set(_6.x,n.pos.y+1.15,_6.z),t.mcam.quaternion.copy(n.model.root.quaternion),n.model.root.visible=!1;let e=g3.r.shadowMap.autoUpdate;g3.r.shadowMap.autoUpdate=!1,g3.r.setRenderTarget(t.mrt),g3.r.render(t.scene,t.mcam),g3.r.shadowMap.autoUpdate=e,n.model.root.visible=!0}g3.render(t.scene,y3,e),_3.update(n,n.spec.red,t.rig.inside,!0),v3.update({p:n,cars:t.cars,order:t.order,pos:t.order.indexOf(t.me)+1,lap:t.me.lap+1,laps:t.free?`∞`:t.laps,time:t.t-(t.me.lt??0),best:t.best,ds:r.track.ds})}(r),n<.5&&g3.adapt(n))),T3.clear()}Q(`#resume`).onclick=()=>a6(!1),Q(`#restart`).onclick=Q(`#again`).onclick=()=>d6(),Q(`#quit`).onclick=Q(`#rquit`).onclick=function(){f6(),g3.setSSR(!1),g3.grade(),x0.set(0,1,0),S0.set(0,0,0,.01),b3=`menu`,document.body.className=`menu`;for(let e of[`#hud`,`#pause`,`#result`,`#touch`])Q(e).hidden=!0;Q(`#menu`).hidden=!1,g3.mOut.uniforms.expo.value=1,g3.mOut.uniforms.sunVis.value=0,g3.mOut.uniforms.blur.value=0,g3.mOut.uniforms.hit.value=0},Q(`#fix`).onclick=()=>{x3.player.repair(),a6(!1)},Q(`#vol`).value=$.vol,Q(`#vol`).oninput=e=>{$.vol=+e.target.value,_3.setVol($.vol),h3()},Q(`#keys`).replaceChildren(...[[`Ga`,`W / ↑`],[`Phanh, lùi`,`S / ↓`],[`Lái`,`A D / ← →`],[`Phanh tay`,`Space`],[`Nitro`,`Shift hoặc N`],[`Đổi góc nhìn`,`C hoặc 1–9`],[`Nhìn sau`,`B`],[`Về đường`,`R`],[`Sửa xe`,`F`],[`Vạch gợi ý`,`G`],[`Đèn`,`L`],[`Số tay`,`Q / E`],[`Máy lái hộ`,`T`],[`Tắt tiếng`,`M`],[`Xoay camera`,`Kéo chuột`],[`Phóng to`,`Lăn chuột`]].map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`span`),i=document.createElement(`b`);return r.textContent=e,i.textContent=t,n.append(r,i),n})),S0.set(0,0,0,.01),document.fonts.load(`800 40px "Barlow Condensed"`).finally(()=>{S3=function(){let e=new pi;e.background=new G(1053471),e.fog=new fi(new G(.045,.06,.06),.02);let t=new pi,n=(e,n,r,i,a,o,s,c)=>{let l=new q(new hc(i,a,o),new So({color:new G(s).multiplyScalar(c)}));l.position.set(e,n,r),t.add(l)};t.add(new q(new hc(40,16,40).translate(0,7,0),new So({color:1712182,side:1})));for(let e of[-7,-2.4,2.4,7])n(e,9,0,.9,.1,24,0xffffff,9);n(-18,4,0,.1,4,16,0xa8c4c8,1),n(18,4,0,.1,4,16,0xffb070,1.4),n(0,3,18,20,3,.1,0xbfd8ff,2);let r=new eh(g3.r);e.environment=r.fromScene(t,.015).texture,r.dispose();let i=new q(new td(60,32,16),new dd({side:1,depthWrite:!1,vertexShader:`varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 p; void main(){ float h=smoothstep(.0,.42,p.y); vec3 c=mix(vec3(.045,.06,.06),vec3(.008,.012,.015),h); gl_FragColor=vec4(c,1.); }`}));e.add(i);let a=new q(new _c(60,64).rotateX(-Math.PI/2),new J({color:856338,roughness:.22,metalness:.4}));a.receiveShadow=!0,e.add(a);let o=new q(new Eu(3.4,3.46,96).rotateX(-Math.PI/2),new So({color:new G(1.5,1,.38)}));o.position.y=.01,e.add(o);let s=new Ef(0xffffff,420,30,.7,.6);return s.position.set(5,9,6),s.castShadow=!0,s.shadow.mapSize.setScalar(1024),s.shadow.bias=-5e-4,e.add(s,s.target),{s:e,c:new wf(34,1,.1,200),a:.75,e:.16,idle:0,car:null}}(),o6($.car),c6(),l6(),requestAnimationFrame(y6),m3.has(`map`)&&($.map=Math.max(0,gv.findIndex(e=>e.id===m3.get(`map`))),m3.has(`car`)&&($.car=+m3.get(`car`)),m3.has(`q`)&&($.quality=m3.get(`q`),g3.setQuality($.quality)),d6())});