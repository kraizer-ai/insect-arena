import{Nn as e}from"./soundtrack-CQGA4ZAf.js";import{g as t,gr as n}from"./three.core-Dw-abHNQ.js";import{B as r,H as i,I as a,L as o,R as s,V as c,z as l}from"./files-D7A6MDvU.js";var u=`
uniform vec4 skinPattern,skinGlowAt,skinGlow,skinEye,skinWing,skinFinish;
uniform vec3 skinMark,skinRim;
uniform float skinWhere,skinClock;
varying vec3 skinP;
float skHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float skBand(float x,float w){
  float d=abs(fract(x+.5)-.5);
  float aa=max(fwidth(x)*.75,.002);
  return 1.-smoothstep(w*.5-aa,w*.5+aa,d);
}
float skNoise(vec3 p){
  vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(skHash(i),skHash(i+vec3(1,0,0)),f.x),mix(skHash(i+vec3(0,1,0)),skHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(skHash(i+vec3(0,0,1)),skHash(i+vec3(1,0,1)),f.x),mix(skHash(i+vec3(0,1,1)),skHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
// Distance to the nearest cell wall of a jittered grid: thin values are cracks.
float skCells(vec3 p){
  vec3 i=floor(p),f=fract(p);
  float a=8.,b=8.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
    vec3 g=vec3(x,y,z);
    vec3 o=vec3(skHash(i+g),skHash(i+g+19.1),skHash(i+g+47.3));
    float d=length(g+o-f);
    if(d<a){b=a;a=d;}else if(d<b)b=d;
  }
  return b-a;
}
float skDots(vec3 p,float r,float keep){
  vec3 i=floor(p),f=fract(p)-.5;
  vec3 o=(vec3(skHash(i),skHash(i+7.7),skHash(i+3.3))-.5)*.36;
  float d=length(f-o);
  float aa=max(fwidth(d),.002);
  return (1.-smoothstep(r-aa,r+aa,d))*step(1.-keep,skHash(i+11.));
}
float skinMask(float face){
  float type=skinPattern.x,w=skinPattern.z;
  vec3 p=skinP/max(skinPattern.y,.01);
  if(type<.5)return 0.;
  if(type<1.5)return skBand(p.x,w);
  if(type<2.5)return skDots(p,w*.5,.55);
  if(type<3.5)return clamp(.62*(skBand(p.x,w)+skBand(p.z,w))+.5*skBand(p.x*2.+.25,.08),0.,1.);
  if(type<4.5){float c=skCells(p);return 1.-smoothstep(w-.03,w+.03,c);}
  if(type<5.5)return skBand(p.x*.8+p.y*.55+p.z*.8,w);
  if(type<6.5)return max(skBand(p.y*1.4,w),skBand(p.x+floor(p.y*1.4+.5)*.5,w*.7)*.85);
  if(type<7.5)return 1.-smoothstep(w-.16,w+.16,face);
  if(type<8.5)return skDots(p,.07+w*.12,.42)+skDots(p*1.7+5.,.05,.25);
  if(type<9.5)return max(skBand(p.x+p.z*.7,w),skBand(p.z-p.x*.45+.3,w*.8))*.9+.12*step(.5,fract(p.x+p.z*.7));
  if(type<10.5){float n=skNoise(p)*.65+skNoise(p*2.3+4.)*.35;return smoothstep(.5-w*.25,.5+w*.25,n);}
  if(type<11.5)return skBand(p.x+p.y*.8,w)*step(.45,skHash(vec3(floor(p.x+p.y*.8+.5),2.,3.)));
  if(type<12.5){float x=p.x+abs(fract(p.z*1.7)-.5)*.9;return skBand(x,w)*step(.4,skHash(vec3(floor(x+.5),5.,1.)));}
  float c=skCells(p);
  return max(1.-smoothstep(w-.03,w+.03,c),skDots(p*1.3+2.,.06,.3));
}
`,d=`
  {
    float rim=1.-smoothstep(skinPattern.z-.16,skinPattern.z+.16,facing);
    float mask=kind==0.?skinMask(facing):0.;
    float where=skinWhere<.5?(1.-dark)*(1.-accent):skinWhere<1.5?(1.-dark):1.;
    vec3 flatPaint=mix(mix(coat,joint,dark),trim,accent);
    if(kind==0.){
      paint=mix(paint,flatPaint,streak*skinFinish.z*.85);
      float metal=skinFinish.x;
      float band2=edge(.36,key)*(1.-edge(.58,key));
      paint=mix(paint,paint*(.78+.32*sun),metal);
      paint=mix(paint,vec3(1.,.97,.9),band2*.28*metal);
      paint=mix(paint,skinRim,rim*.42*skinFinish.y);
      vec3 ink=skinMark*mix(.62,1.,base)+.1*sun;
      paint=mix(paint,ink,clamp(mask*skinPattern.w*where,0.,1.));
    }
    if(kind==3.)paint=mix(paint,skinEye.rgb*mix(.7,1.15,edge(.235,key)),skinEye.a);
    if(kind==2.||kind==4.||kind==5.)paint=mix(paint,skinWing.rgb*mix(.82,1.08,base),skinWing.a);
    float pulse=.84+.16*sin(floor(skinClock*12.)/12.*2.6);
    float glow=skinGlowAt.x*accent*float(kind==0.)+skinGlowAt.y*mask*where+skinGlowAt.z*float(kind==3.)+skinGlowAt.w*rim*float(kind==0.);
    glow=clamp(glow*skinGlow.a*pulse,0.,1.);
    paint=mix(paint,mix(skinGlow.rgb,vec3(1.),.28*glow),glow);
  }
`,f=`      if(stress>.15){`,p=`
uniform vec3 skinPaints[9],skinBase[9];
uniform float skinSpecies,skinKind,skinPart;
`,m=`
  vec3 skinEmit=vec3(0.);
  {
    vec3 a=pow(max(diffuseColor.rgb,vec3(1e-4)),vec3(.4545));
    float high=max(a.r,max(a.g,a.b));
    int id=int(skinSpecies+.5);
    float dark=0.,accent=0.;
    #define SKE(t,x) smoothstep((t)-.025,(t)+.025,(x))
    if(id==0){dark=1.-SKE(.244,high);accent=SKE(.07,a.r-a.g)*SKE(.4,a.r);}
    else if(id==1){dark=1.-SKE(.41,a.r);accent=SKE(.41,a.r)*(1.-SKE(.68,a.r));}
    else if(id==2){dark=1.-SKE(.215,high);accent=SKE(.18,a.r-a.b)*SKE(.38,a.r);}
    else if(id==3){dark=1.-SKE(.322,a.r);accent=SKE(.322,a.r)*(1.-SKE(.636,a.r));}
    else if(id==4){dark=1.-SKE(.215,a.g);accent=SKE(.12,a.g-a.b);}
    else if(id==5){dark=1.-SKE(.12,a.r);accent=SKE(.812,a.r);}
    else if(id==6){dark=1.-SKE(.157,a.b);accent=SKE(.59,min(a.r,a.g));}
    else if(id==7){dark=1.-SKE(.107,a.r);accent=SKE(.39,a.r);}
    else if(id==8){dark=1.-SKE(.344,a.r);accent=SKE(.401,a.g);}
    else{dark=1.-SKE(.35,a.r);accent=SKE(.35,a.r)*(1.-SKE(.52,a.r));}
    // Parts named by their material (skinPart 1 shell, 2 limb): their colour cannot tell them apart.
    if(skinPart>.5)dark=float(skinPart>1.5);
    vec3 from=mix(mix(skinBase[1],skinBase[4],dark),skinBase[7],accent);
    vec3 to=mix(mix(skinPaints[1],skinPaints[4],dark),skinPaints[7],accent);
    vec3 lift=mix(mix(skinPaints[2],skinPaints[5],dark),skinPaints[8],accent);
    vec3 deep=mix(mix(skinPaints[0],skinPaints[3],dark),skinPaints[6],accent);
    const vec3 W=vec3(.299,.587,.114);
    float k=clamp(dot(a,W)/max(skinPart>.5?.06:dot(from,W),.03),.2,2.6);
    vec3 c=k<1.?mix(deep,to,smoothstep(.2,1.,k)):mix(to,lift,clamp((k-1.)*.7,0.,1.));
    float face=abs(dot(normalize(vNormal),normalize(vViewPosition)));
    float rim=1.-smoothstep(skinPattern.z-.16,skinPattern.z+.16,face);
    float shell=float(skinKind<.5);
    float mask=shell*skinMask(face);
    float where=skinWhere<.5?(1.-dark)*(1.-accent):skinWhere<1.5?(1.-dark):1.;
    float eye=float(skinKind>2.5&&skinKind<3.5);
    if(shell>.5){
      c=mix(c,skinRim,rim*.38*skinFinish.y);
      c=mix(c,skinMark*clamp(k,.55,1.25),clamp(mask*skinPattern.w*where,0.,1.));
      diffuseColor.rgb=pow(c,vec3(2.2));
    }else if(eye>.5){
      diffuseColor.rgb=mix(diffuseColor.rgb,pow(skinEye.rgb*clamp(k,.6,1.3),vec3(2.2)),skinEye.a);
    }else if(skinKind>1.5){
      float l=clamp(dot(a,W)/.6,.7,1.2);
      diffuseColor.rgb=mix(diffuseColor.rgb,pow(skinWing.rgb*l,vec3(2.2)),skinWing.a);
    }
    float pulse=.84+.16*sin(skinClock*2.6);
    float glow=skinGlowAt.x*accent*shell+skinGlowAt.y*mask*where+skinGlowAt.z*eye+skinGlowAt.w*rim*shell;
    skinEmit=pow(skinGlow.rgb,vec3(2.2))*clamp(glow,0.,1.)*skinGlow.a*pulse*1.6;
  }
`,h=e=>`vec3(length(${e}[0].xyz),length(${e}[1].xyz),length(${e}[2].xyz))`;function g(e){let t=e.includes(`bones[`)?`part`:`modelMatrix`;return`varying vec3 skinP;
`+e.replace(`local=position;`,`local=position;\n    skinP=position*${h(t)};`)}var _=e=>e.replace(`void main(){`,u+`
void main(){`).replace(f,d+f),v=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,y={get value(){return v?0:performance.now()/1e3%600}};function b(e,t){this.userData.skin.compile.call(this,e,t),Object.assign(e.uniforms,this.userData.skin.uniforms),e.vertexShader=`varying vec3 skinP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
skinP=position*`+h(`modelMatrix`)+`;`),e.fragmentShader=(u+p+e.fragmentShader).replace(`#include <color_fragment>`,`#include <color_fragment>
`+m).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=skinEmit;`)}var x=e=>new t(e).convertLinearToSRGB(),S=(e,t)=>{let r=x(e);return new n(r.r,r.g,r.b,t)},C=new Set([2]);function w(e,t=``){return C.has(e)?/tarsus|tibia|femur|antenna/.test(t)?2:+!!/^(abd_|elytron|head|pronotum|body)/.test(t):0}var T={gloss:[0,0,0],metal:[1,0,.3],pearl:[0,1,0],matte:[0,0,1],paper:[0,0,1]},E={gloss:{roughness:.17,metalness:.28,clearcoat:.5},metal:{roughness:.2,metalness:.78,clearcoat:.3},pearl:{roughness:.22,metalness:.12,clearcoat:.8},matte:{roughness:.74,metalness:.03,clearcoat:0},paper:{roughness:.95,metalness:0,clearcoat:0}};function D(t,r){let[i,a,s,c]=t.pattern;return{skinPaints:{value:[...t.coat,...t.joint,...t.trim].map(x)},skinBase:{value:e[r].map(x)},skinSpecies:{value:r},skinPattern:{value:new n(o[i]??0,a,s,c)},skinGlowAt:{value:new n(...t.glowAt)},skinGlow:{value:S(t.glow,t.power)},skinEye:{value:S(t.eye?.[0]??0xffffff,t.eye?.[1]??0)},skinWing:{value:S(t.wing?.[0]??0xffffff,t.wing?.[1]??0)},skinFinish:{value:new n(...T[t.finish]||T.gloss,0)},skinMark:{value:x(t.mark)},skinRim:{value:x(t.rimColor)},skinWhere:{value:t.where},skinClock:y}}var O=e=>e?.isShaderMaterial&&e.uniforms?.paints,k=new Map,A=t=>(k.has(t)||k.set(t,e[t].map(x)),k.get(t));function j(e,t,n){let r=e.userData.skinBase??={vertex:e.vertexShader,fragment:e.fragmentShader};t?(e.vertexShader=g(r.vertex),e.fragmentShader=_(r.fragment),Object.assign(e.uniforms,t),e.uniforms.paints.value=t.skinPaints.value):(e.vertexShader=r.vertex,e.fragmentShader=r.fragment,e.uniforms.paints.value=A(n)),e.userData.skinned=!!t,e.needsUpdate=!0}function M(e,t,n,r,i,a=``){if(!e||e.name?.startsWith(`setae`)||!e.onBeforeCompile)return;let o=e.userData.skinBase??={compile:e.onBeforeCompile,roughness:e.roughness,metalness:e.metalness,clearcoat:e.clearcoat};if(t){let s={value:w(i,a)};if(e.userData.skin={compile:o.compile,uniforms:{...t,skinKind:{value:r},skinPart:s}},e.onBeforeCompile=b,r===0){let t=E[n.finish]||E.gloss;e.roughness=t.roughness,e.metalness=t.metalness,`clearcoat`in e&&e.isMeshPhysicalMaterial&&(e.clearcoat=t.clearcoat)}}else e.onBeforeCompile=o.compile,e.roughness=o.roughness,e.metalness=o.metalness,e.isMeshPhysicalMaterial&&(e.clearcoat=o.clearcoat),delete e.userData.skin;e.userData.skinned=!!t,e.needsUpdate=!0}function N(e,t,n,r=null){n=c(n);let i=l(t,n,r),a=i?n:null,o=e.skins||[];if(e.skinKey===a&&o.every(e=>!!e.mesh.material.userData.skinned==!!i)&&e.paints.every(e=>!O(e.drawn)||!!e.drawn.userData.skinned==!!i))return e;let s=i?D(i,t):null;for(let{o:n,drawn:r,natural:a}of e.paints){let e=r?.uniforms?.kind?.value??(r?.name===`hindwing`?2:0);O(r)&&j(r,s,t),M(a,s,i,e,t,n?.name)}for(let{mesh:e}of o)j(e.material,s,t);return e.skinKey=a,e.skinUniforms=s,e}function P(e,t,n,r,i,a,o){if(e.real)return e.exhibit(t,r,i,a,n,o);let s=e.model(1,t);return N(s,t,n),e.exhibit(t,r,i,a),s}export{a as LOOKS,N as applySkin,P as exhibitSkin,s as heroTurn,w as litPart,l as lookFor,r as skinColors,c as skinKeyOf,i as skinKeys};