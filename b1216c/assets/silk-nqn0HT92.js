import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{At as t,Jt as n,Qt as r,_t as i,et as a,jt as o,kt as s,mt as c,nt as l,qt as u,y as d}from"./three.module-BvKF1-19.js";var f=e({InkPass:()=>p}),p=class{constructor(){this.target=new r(1,1,{samples:4,colorSpace:s,depthTexture:new d(1,1,u)}),this.cam=new c(-1,1,1,-1,0,1),this.s=new t;let e=this.uniforms={planes:{value:new n},paint:{value:this.target.texture},depth:{value:this.target.depthTexture},pixel:{value:new n},clock:{value:0},nib:{value:1},preview:{value:0}},a=new o({uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
varying vec2 uv0;
      uniform sampler2D paint,depth;
      uniform vec2 pixel,planes;
      uniform float clock,nib,preview;
      float units(float z){return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));}
      float grain(vec2 p){
        vec3 q=fract(vec3(p.xyx)*.1031);
        q+=dot(q,q.yzx+31.32);
        return fract((q.x+q.y)*q.z);
      }
      // Opaque shell tags use just 1..30 of the 255 alpha levels. After
      // two- or four-sample resolve, coverage still rounds to quarters.
      // Never interpret a filtered texel at the silhouette as a joint.
      float coverage(float a){return clamp(floor((1.-a)*4.+.5)*.25,0.,1.);}
      const vec2 offsets[8] = vec2[8](vec2(1.,0.),vec2(0.,1.),vec2(-1.,0.),vec2(0.,-1.),
        vec2(1.,1.),vec2(-1.,1.),vec2(-1.,-1.),vec2(1.,-1.));
      void main(){
        vec2 p=uv0;
        ivec2 xy=ivec2(gl_FragCoord.xy);
        vec4 center=texelFetch(paint,xy,0);
        ivec2 last=textureSize(paint,0)-ivec2(1);
        float own=coverage(center.a);
        float z=units(texelFetch(depth,xy,0).r);
        float cover=0.,joint=0.;
        // Grow a single solid silhouette outwards. The inner seams live on
        // only the rear face of a depth step so two touching legs share a line.
        if(own<1.) {
          for(int i=0;i<8;i++){
            vec2 d=offsets[i];
            float mask=coverage(texelFetch(paint,clamp(xy+ivec2(d),ivec2(0),last),0).a);
            float dist=i<4?1.:1.414214;
            if(mask>0.)cover=max(cover,clamp(nib-dist+mask,0.,1.));
          }
          if(cover<.998 && (nib>1.42 || cover>0.)){
            for(int i=0;i<8;i++){
              vec2 d=offsets[i]*(i<4?1.:.7071068);
              float a=texture2D(paint,p+pixel*d*nib).a;
              cover=max(cover,clamp((1.-a)*1.08,0.,1.));
            }
          }
        }else{
          for(int i=0;i<8;i++) {
            ivec2 q=clamp(xy+ivec2(offsets[i]),ivec2(0),last);
            float id=texelFetch(paint,q,0).a;
            if(id>.122)continue;
            float front=units(texelFetch(depth,q,0).r);
            float diff=(z-front)/max(1.,front);
            float tag=step(.0025,abs(id-center.a));
            float seam=max(smoothstep(.005,.014,diff),tag*smoothstep(.00002,.0018,diff));
            joint=max(joint,seam*(i<4?1.:.42));
          }
        }
        float outline=cover*(1.-smoothstep(.30,.95,own));
        float line=max(outline,joint*mix(.72,.96,preview));
        vec3 ink=vec3(.031,.025,.052);
        vec3 dye=pow(max(center.rgb,vec3(0.)),vec3(.45454545));
        float lum=dot(dye,vec3(.25,.64,.11));
        // Restrict the cool atmospheric wash to the background. The pigment
        // of a cel is selected upstream, with no displaced duplicate image.
        vec3 ground=dye*vec3(.97,.992,1.022);
        ground+=vec3(.017,.026,.052)*(1.-smoothstep(.04,.55,lum));
        ground+=vec3(.042,.012,-.039)*smoothstep(.52,.92,lum);
        dye=mix(ground,dye,own);
        float paper=grain(floor(gl_FragCoord.xy*.74))-.5;
        float grain0=grain(gl_FragCoord.xy+vec2(7.,13.)*mod(clock,43.))-.5;
        dye+=(.017*paper+.029*grain0)*(.52+.47*sin(clamp(lum,0.,1.)*3.14159));
        dye*=1.-.17*smoothstep(.34,.755,distance(p,vec2(.5)));
        gl_FragColor=vec4(mix(dye,ink,line),1.);
      }`});this.s.add(new l(new i(2,2),a))}render(e,t,n,r,i=!1,o=4){let s=e.getDrawingBufferSize(this.uniforms.pixel.value);this.target.samples!==o&&(this.target.samples=o,this.target.width===s.x&&this.target.height===s.y&&this.target.dispose()),this.target.setSize(s.x,s.y),this.uniforms.nib.value=i?a.clamp(s.y/386,1.82,3.65):a.clamp(s.y/642,1.23,2.45),this.uniforms.preview.value=+!!i,s.set(1/s.x,1/s.y),this.uniforms.clock.value=Math.floor(r*12),this.uniforms.planes.value.set(n.near,n.far),e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),e.render(this.s,this.cam)}};export{f as n,p as t};