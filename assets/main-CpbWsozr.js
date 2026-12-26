import{A as e,At as t,B as n,Bt as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,Gt as p,H as m,Ht as h,I as g,It as _,J as v,K as y,Kt as b,L as x,Lt as S,M as C,N as w,Nt as T,O as E,Ot as D,P as O,Pt as k,Q as A,R as ee,Rt as te,S as ne,St as j,T as M,Tt as re,U as ie,Ut as N,V as ae,Vt as oe,W as se,Wt as P,X as F,Y as I,Z as ce,_ as le,_t as ue,at as de,b as L,bt as fe,c as pe,ct as R,d as me,et as he,f as z,ft as ge,g as B,gt as _e,h as V,ht as H,i as ve,it as ye,j as be,jt as xe,k as U,l as Se,lt as W,m as Ce,mt as we,n as Te,nt as Ee,o as De,ot as Oe,pt as G,q as K,qt as q,r as ke,s as Ae,st as je,t as Me,u as Ne,ut as Pe,v as J,vt as Fe,w as Ie,wt as Le,x as Re,xt as ze,y as Be,yt as Ve,z as He,zt as Ue}from"./layouts-BO3OSHXu.js";var We=(e,t)=>e.road_level+e.road_fall*Math.max(-12e3,Math.min(24e3,t));function Ge(e,t,n){let r=e.road_edge,i=t=>We(e,t),[a,o]=e.driveway,[s,c]=e.boundary,l=(t.outbuildings??[]).find(e=>e.id===`driveway`)?.z??-115,u=(e,t,r,i,a,o,s=1,c=1,l=!0)=>{let u=[],d=[];for(let o=0;o<s;o++)for(let f=0;f<c;f++){let p=e+(t-e)*o/s,m=e+(t-e)*(o+1)/s,h=r+(i-r)*f/c,g=r+(i-r)*(f+1)/c;for(let[e,t]of[[p,h],[m,h],[m,g],[p,h],[m,g],[p,g]])u.push(e*V,a(e,t)*V,-t*V),d.push(e*V,t*V);if(l){let e=a(p,h),t=a(m,g),r=a(m,h),i=a(p,g);n.floors.push({x0:p,x1:m,y0:h,y1:g,z0:Math.min(e,t,r,i)-60,z1:(e+t+r+i)/4})}}if(o===`grass`||o===`earth`||o===`lawn`){let n=(e,t,n,r)=>{let i=a(e,t),o=a(n,r),s=[[e,t,i],[n,r,o],[n,r,o-450],[e,t,i],[n,r,o-450],[e,t,i-450]];for(let[e,t,n]of[...s,...s.slice().reverse()])u.push(e*V,n*V,-t*V),d.push((e+t)*V,n*V)};for(let a=0;a<s;a++){let o=e+(t-e)*a/s,c=e+(t-e)*(a+1)/s;n(o,r,c,r),n(o,i,c,i)}for(let a=0;a<c;a++){let o=r+(i-r)*a/c,s=r+(i-r)*(a+1)/c;n(e,o,e,s),n(t,o,t,s)}}let p=new E;p.setAttribute(`position`,new f(u,3)),p.setAttribute(`uv`,new f(d,2)),p.computeVertexNormals(),n.add(o,p)},d=7,p=()=>(d=d*16807%2147483647,d/2147483647),m=(e,t,r,i,a,o,s)=>{u(e,t,r,i,a,`lawn`,o,s);let c=Math.round((t-e)*(i-r)*1e-6*2800),l=[],d=[],m=[];for(let n=0;n<c;n++){let n=e+p()*(t-e),o=r+p()*(i-r),s=a(n,o)-6,c=p()*6.283,u=45+50*p(),f=3.6+2*p(),h=.45+.95*p(),g=.2+.5*p(),_=Math.floor(p()*16.3)%16,v=Math.cos(c),y=Math.sin(c),b=[],x=0,S=s,C=h;for(let e=0;e<3;e++){let t=f*[.75,1,.55][e];b.push([n+v*x-y*t,o+y*x+v*t,S],[n+v*x+y*t,o+y*x-v*t,S]),x+=Math.cos(C)*u/2,S+=Math.sin(C)*u/2,C-=g}let w=-Math.sin(h)*.45,T=Math.hypot(w,1),E=[v*w/T,1/T,-y*w/T];for(let e of[0,1,3,0,3,2,2,3,5,2,5,4]){let t=b[e];l.push(t[0]*V,t[2]*V,-t[1]*V),d.push(...E),m.push((_+(e%2?.92:.08))/16,[.03,.5,.97][e>>1])}}let h=new E;h.setAttribute(`position`,new f(l,3)),h.setAttribute(`normal`,new f(d,3)),h.setAttribute(`uv`,new f(m,2)),n.add(`lawn_blade`,h)},h=(e,t,n)=>e+(t-e)*Math.max(0,Math.min(1,n)),g=e=>(t,n)=>h(e,i(t),n/r),_=(e,t,r,a,o)=>{let s=Math.min(i(e),i(r))-120;n.box(e,t,r,a,s,o-55,`plaster`),n.box(e-18,t-18,r+18,a+18,o-55,o,`plaster`,`none`)};u(-6e4,-12e3,-45e3,r,i,`road`),u(-12e3,24e3,-45e3,r,i,`road`,144),u(24e3,8e4,-45e3,r,i,`road`),u(-6e4,-12e3,r,0,g(i(-9e3)),`grass`),u(-12e3,-6900,r,0,g(i(-9e3)),`grass`,12),u(-6900,s,r,0,g(0),`floor:#8f8d87`,24),u(17600,24e3,r,0,g(i(18e3)),`floor:#8f8d87`,24),u(24e3,8e4,r,0,g(i(18e3)),`grass`),n.box(c+130,0,8e4,120,-2500,-195,`plaster`,`none`),u(a,o,r,0,g(l),`paver`,20,16),u(o,c,r+1300,0,g(l),`paver`,2,13),n.box(10195,0,c,13200,l-60,l,`paver`,`floor`);let[v,y]=e.kerb_tops,b=e.kerb_step,x=r+140,S=-2350,C=-800,w=e=>(t,n)=>n>C?-70:h(e,-70,(n-S)/1550);u(s,b,x,S,()=>v-60,`earth`,8,4),u(b,a-450,x,S,()=>y-50,`earth`,8,4),u(a-450,a-140+10,x,r+1080,()=>y-50,`earth`),m(s,b,S,C,w(v-60),6,4),m(b,a-450,S,C,w(y-50),6,3),m(a-450,a,r+1080,C,(e,t)=>h(w(y-50)(e,t),g(l)(a,t)+8,(e-a+450)/450),3,5),n.box(s,C,5410,0,-150,-70,`floor:#a7a8a2`,`floor`),_(s,r,b,x,v),_(b,r,a,x,y),_(a-140,x,a,r+1080,y),_(s-140,r,s,r+1200,v);let T=(e,t,r,i,a,o,s)=>{let c=Math.max(i(t),i(r))+a;if(!o){n.box(e,t,e+130,r,-900,c,s);return}n.box(e,t,e+130,r,-1e3,Math.min(i(t),i(r))+180,s),n.box(e-10,t,e+140,r,c-110,c,s);let l=Math.round((r-t)/210);for(let a=0;a<=l;a++){let o=t+(r-t-80)*a/l;n.box(e+25,o,e+105,o+80,i(t)+100,c-100,s,`none`)}};T(s-130,-900,13200,()=>0,1200,!1,`plaster`),T(s-130,r+1200,-900,()=>50,1050,!0,`plaster`),T(c,-1300,13200,()=>l,950,!1,`plaster`),T(c,r+1100,-1300,()=>l-250,950,!0,`plaster`);let D=o+950,O=i(o)+440,k=i(D)+380,A=17600;_(o,r,D,x,O),_(D,r,A,x,k),_(o,x,o+140,r+1300,O),_(D-140,x,D,r+1300,O),u(o+140,D-140,x,r+1300,()=>O-60,`earth`),u(c+130,A,r+1300,0,(e,t)=>h(O-60,-60,(t-r-1300)/2600),`lawn`,2,4),n.box(o,r+1220,c+130,r+1300,-900,O,`plaster`),u(D,A,x,r+1300,()=>k-60,`earth`,2),n.box(o+20,r+260,o+100,r+900,O-100,O+620,`stone`)}var Ke={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},qe=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Je=new Fe(-1,1,1,-1,0,1),Ye=new class extends E{constructor(){super(),this.setAttribute(`position`,new f([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new f([0,2,0,0,2,0],2))}},Xe=class{constructor(e){this._mesh=new W(Ye,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Je)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ze=class extends qe{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof k?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=r.clone(e.uniforms),this.material=new k({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xe(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Qe=class extends qe{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},$e=class extends qe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},et=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new P);this._width=n.width,this._height=n.height,t=new q(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:F}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ze(Ke),this.copyPass.material.blending=0,this.timer=new te}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Qe!==void 0&&(r instanceof Qe?n=!0:r instanceof $e&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},tt=class extends qe{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new C}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},nt={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new C(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},rt=class e extends qe{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e===void 0?new P(256,256):new P(e.x,e.y),this.clearColor=new C(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new q(a,o,{type:F,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new q(a,o,{type:F,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new q(a,o,{type:F,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=nt;this.highPassUniforms=r.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new k({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=r.clone(Ke.uniforms),this.blendMaterial=new k({uniforms:this.copyUniforms,vertexShader:Ke.vertexShader,fragmentShader:Ke.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new C,this._oldClearAlpha=1,this._basic=new Pe,this._fsQuad=new Xe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new k({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new k({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};rt.BlurDirectionX=new P(1,0),rt.BlurDirectionY=new P(0,1);var it={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},at=class extends qe{constructor(){super(),this.isOutputPass=!0,this.uniforms=r.clone(it.uniforms),this.material=new D({name:it.name,uniforms:this.uniforms,vertexShader:it.vertexShader,fragmentShader:it.fragmentShader}),this._fsQuad=new Xe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},w.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ot={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new P},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new R},cameraProjectionMatrixInverse:{value:new R},cameraWorldMatrix:{value:new R},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new p(-1,-1,-1)},sceneBoxMax:{value:new p(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},st={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ct={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function lt(e=5){let n=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=ut(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new p(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new He(a,n,n);return o.wrapS=t,o.wrapT=t,o.needsUpdate=!0,o}function ut(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var dt={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:ft(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new P},cameraProjectionMatrixInverse:{value:new R},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ft(e,t,n){let r=pt(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function pt(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new p(Math.cos(a),Math.sin(a),o))}return r}var mt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,re=u&255,ie=this.perm[j+this.perm[M+this.perm[re]]]%12,N=this.perm[j+y+this.perm[M+b+this.perm[re+x]]]%12,ae=this.perm[j+S+this.perm[M+C+this.perm[re+w]]]%12,oe=this.perm[j+1+this.perm[M+1+this.perm[re+1]]]%12,se=.6-g*g-_*_-v*v;se<0?r=0:(se*=se,r=se*se*this._dot3(this.grad3[ie],g,_,v));let P=.6-T*T-E*E-D*D;P<0?i=0:(P*=P,i=P*P*this._dot3(this.grad3[N],T,E,D));let F=.6-O*O-k*k-A*A;F<0?a=0:(F*=F,a=F*F*this._dot3(this.grad3[ae],O,k,A));let I=.6-ee*ee-te*te-ne*ne;return I<0?o=0:(I*=I,o=I*I*this._dot3(this.grad3[oe],ee,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+A+ee+te+ne,M=+(a[j][0]>=3),re=+(a[j][1]>=3),ie=+(a[j][2]>=3),N=+(a[j][3]>=3),ae=+(a[j][0]>=2),oe=+(a[j][1]>=2),se=+(a[j][2]>=2),P=+(a[j][3]>=2),F=+(a[j][0]>=1),I=+(a[j][1]>=1),ce=+(a[j][2]>=1),le=+(a[j][3]>=1),ue=w-M+c,de=T-re+c,L=E-ie+c,fe=D-N+c,pe=w-ae+2*c,R=T-oe+2*c,me=E-se+2*c,he=D-P+2*c,z=w-F+3*c,ge=T-I+3*c,B=E-ce+3*c,_e=D-le+3*c,V=w-1+4*c,H=T-1+4*c,ve=E-1+4*c,ye=D-1+4*c,be=h&255,xe=g&255,U=_&255,Se=v&255,W=o[be+o[xe+o[U+o[Se]]]]%32,Ce=o[be+M+o[xe+re+o[U+ie+o[Se+N]]]]%32,we=o[be+ae+o[xe+oe+o[U+se+o[Se+P]]]]%32,Te=o[be+F+o[xe+I+o[U+ce+o[Se+le]]]]%32,Ee=o[be+1+o[xe+1+o[U+1+o[Se+1]]]]%32,De=.6-w*w-T*T-E*E-D*D;De<0?l=0:(De*=De,l=De*De*this._dot4(i[W],w,T,E,D));let Oe=.6-ue*ue-de*de-L*L-fe*fe;Oe<0?u=0:(Oe*=Oe,u=Oe*Oe*this._dot4(i[Ce],ue,de,L,fe));let G=.6-pe*pe-R*R-me*me-he*he;G<0?d=0:(G*=G,d=G*G*this._dot4(i[we],pe,R,me,he));let K=.6-z*z-ge*ge-B*B-_e*_e;K<0?f=0:(K*=K,f=K*K*this._dot4(i[Te],z,ge,B,_e));let q=.6-V*V-H*H-ve*ve-ye*ye;return q<0?p=0:(q*=q,p=q*q*this._dot4(i[Ee],V,H,ve,ye)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},ht=class e extends qe{constructor(e,t,n=512,i=512,a,o,s){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=lt(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new q(this.width,this.height,{type:F,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new k({defines:Object.assign({},ot.defines),uniforms:r.clone(ot.uniforms),vertexShader:ot.vertexShader,fragmentShader:ot.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ge,this.normalMaterial.blending=0,this.pdMaterial=new k({defines:Object.assign({},dt.defines),uniforms:r.clone(dt.uniforms),vertexShader:dt.vertexShader,fragmentShader:dt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new k({defines:Object.assign({},st.defines),uniforms:r.clone(st.uniforms),vertexShader:st.vertexShader,fragmentShader:st.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new k({uniforms:r.clone(Ke.uniforms),vertexShader:Ke.vertexShader,fragmentShader:Ke.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new k({uniforms:r.clone(ct.uniforms),vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Xe(null),this._originalClearColor=new C,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),s!==void 0&&this.updatePdMaterial(s)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new ae;e.format=n,e.type=h,this.normalRenderTarget=new q(this.width,this.height,{minFilter:H,magFilter:H,type:F,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let r=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ft(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let n=new mt,r=e*e*4,i=new Uint8Array(r);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let a=t,o=r;i[(t*e+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(t*e+r)*4+1]=(n.noise(a+e,o)*.5+.5)*255,i[(t*e+r)*4+2]=(n.noise(a,o+e)*.5+.5)*255,i[(t*e+r)*4+3]=(n.noise(a+e,o+e)*.5+.5)*255}let a=new He(i,e,e,s,oe);return a.wrapS=t,a.wrapT=t,a.needsUpdate=!0,a}};ht.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gt=new Set([`plaster`,`glass`,`door`,`darktimber`,`frame`,`stone`,`timber`,`balustrade`,`metal`]),_t=class{mats;solids=[];floors=[];geos=new Map;castShadow=new Set([`glass`,`canopy`,`balustrade`]);constructor(e){this.mats=e}box(e,t,n,r,i,a,o,s){let l=s??(gt.has(o)?`solid`:o.startsWith(`floor:`)||o===`paver`?`floor`:`none`);l!==`none`&&(l===`solid`?this.solids:this.floors).push({x0:Math.min(e,n),x1:Math.max(e,n),y0:Math.min(t,r),y1:Math.max(t,r),z0:Math.min(i,a),z1:Math.max(i,a)});let u=Math.min(e,n),d=Math.max(e,n),f=Math.min(t,r),p=Math.max(t,r),m=Math.min(i,a),h=Math.max(i,a),g=(d-u)*V,_=(h-m)*V,v=(p-f)*V;if(g<=0||_<=0||v<=0)return;let y=new c(g,_,v),b=y.getAttribute(`uv`),x=[[v,_],[v,_],[g,v],[g,v],[g,_],[g,_]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;b.setXY(n,b.getX(n)*x[e][0],b.getY(n)*x[e][1])}y.translate((u+d)/2*V,(m+h)/2*V,-(f+p)/2*V),this.add(o,y)}prism(e,t,n,r,i){let a=new se(new d(r.map(e=>new P(e[0]*V,e[1]*V))),{depth:(n-t)*V,bevelEnabled:!1});e===`y`?(a.rotateY(Math.PI/2),a.translate(t*V,0,0)):a.translate(0,0,-n*V),this.add(i,a)}cyl(e,t,n,r,i,a,o=20){let s=new x(n*V,n*V,(i-r)*V,o);s.translate(e*V,(r+i)/2*V,-t*V),this.add(a,s)}tube(e,t,n,r=0){let i=e.map(e=>new p(e[0]*V,e[2]*V,-e[1]*V)),a=new g,o=i[0];for(let e=1;e<i.length-1;e++){let t=Math.min(r*V,i[e].distanceTo(i[e-1])*.49,i[e].distanceTo(i[e+1])*.49),n=i[e].clone().lerp(i[e-1],t/i[e].distanceTo(i[e-1])),s=i[e].clone().lerp(i[e+1],t/i[e].distanceTo(i[e+1]));a.add(new Ee(o,n)),a.add(new re(n,i[e],s)),o=s}a.add(new Ee(o,i[i.length-1])),this.add(n,new Ue(a,Math.max(1,Math.ceil(a.getLength()/.02)),t*V,14))}sphere(e,t,n,r,i,a=1){let o=new _(r*V,14,10);o.scale(1,a,1),o.translate(e*V,n*V,-t*V),this.add(i,o)}add(e,t){let n=t.index?t.toNonIndexed():t;for(let e of Object.keys(n.attributes))[`position`,`normal`,`uv`].includes(e)||n.deleteAttribute(e);this.geos.has(e)||this.geos.set(e,[]),this.geos.get(e).push(n)}build(){let e=new I;for(let[t,n]of this.geos){let r=Se(n,!1);if(!r)continue;let i=new W(r,this.mats.get(t)),a=this.mats.get(t).transparent;i.castShadow=t!==`emissive`&&t!==`lawn_blade`&&!a,i.receiveShadow=t!==`emissive`,i.name=`batch:`+t,e.add(i)}return e}},vt=new C(1,1,1),yt=new C(1,.9,.78),bt=new C(.95,.97,1),xt=new C(1,.92,.75),St=new C(1,.88,.7),Ct=new Set([`balcony`,`steps`,`veranda`,`porch`]),wt=new p(0,-1,0),Tt=new p(0,1,0);function Et(e,t){let n=e.defaults??{},r=n.wall_thickness??{},i=r.external??230,a=r.internal??115,o=n.slab_thickness??150,s=n.floor_to_floor??3e3,c=n.wall_paint?`paint:`+n.wall_paint:void 0,l=[],u=[],d=[],f=[],m={},h={},g=e.levels,_={};g.forEach(e=>{_[e.id]=e,h[e.id]=e.elevation??0});let v=(e,t,n)=>{let r=-1,i=-1e9;return d.forEach((a,o)=>{e>=a.x0-1&&e<=a.x1+1&&t>=a.y0-1&&t<=a.y1+1&&a.e<=n+50&&a.e>i&&(i=a.e,r=o)}),r},y=e=>{let t=e.ext?-1:e.room??v(e.a[0],e.a[1],e.a[2]);if(!e.ext&&t<0)return;let n=B(e.a[0],e.a[1],e.a[2]);f.push({a:n,b:e.b?B(e.b[0],e.b[1],e.b[2]):n.clone(),dir:(e.dir??wt).clone().normalize(),cin:e.cin??.9,cout:e.cout??.4,I:e.I,rad:e.rad??4.5,col:e.col??vt,ext:!!e.ext,room:t})},b=new Map;return g.forEach(e=>(e.stairs??[]).forEach(t=>{let n=_[t.to],r=_[t.from??e.id]?.elevation??e.elevation??0,i=n?.elevation??r+s,a=pe(t,r,i).hole;(b.get(t.to)??b.set(t.to,[]).get(t.to)).push(a)})),g.forEach((e,n)=>{let r=e.elevation??0,f=e.height??s,h=r+f-o,v=e.footprint?L(e.footprint):null,x=e.rooms??[],S=g[n+1]?.rooms??[],w={};x.forEach(e=>{w[e.id]=e});let T=b.get(e.id)??[],E={},D=(e.stairs??[]).map(e=>({s:e,toE:_[e.to]?_[e.to].elevation??0:r+f})),O=(e,t)=>{for(let n of D){let i=Ae(n.s,r,n.toE,e,t);if(i)return i}return null},k=new Set,A=(e,t,n,r,i)=>{let a=(e?`h`:`v`)+t;(E[a]??={hor:e,c:t,segs:[]}).segs.push({a:Math.min(n,r),b:Math.max(n,r),t:i})},ee=x.filter(e=>!Ct.has(e.type??``)),te=d.length;x.forEach(s=>{let c=L(s),l=s.type??`default`,u=s.color??me[l]??me.default;if(J(c,[...T,...x.filter(e=>e.within===s.id).map(L)]).forEach(e=>{let n=r-(s.drop??0);t.box(e.x0,e.y0,e.x1,e.y1,n-o,n-12,`ceiling`);let i=s.floor_inlay;if(t.box(e.x0,e.y0,e.x1,e.y1,n-12,n,i?i.border:`floor:`+u,`floor`),i){let[r,a,o,s]=i.margin;t.box(Math.max(e.x0,c.x0+r),Math.max(e.y0,c.y0+a),Math.min(e.x1,c.x1-o),Math.min(e.y1,c.y1-s),n,n+1.5,i.field)}}),l===`balcony`&&s.railing!==`none`){let e=1050,n=s.railing===`slats`,i=n?`timber`:`balustrade`;[[`h`,c.y0,c.x0,c.x1,1],[`h`,c.y1,c.x0,c.x1,-1],[`v`,c.x0,c.y0,c.y1,1],[`v`,c.x1,c.y0,c.y1,-1]].forEach(a=>{let o=[];ee.forEach(e=>{let t=L(e);a[0]===`h`?(Math.abs(t.y0-a[1])<2||Math.abs(t.y1-a[1])<2)&&o.push([t.x0,t.x1]):(Math.abs(t.x0-a[1])<2||Math.abs(t.x1-a[1])<2)&&o.push([t.y0,t.y1])}),Re(a[2],a[3],o).forEach(o=>{if(a[0]===`h`){let s=a[4]>0?a[1]:a[1]-80;t.box(o[0],s,o[1],s+80,r,r+e,i),n||t.box(o[0],s-10,o[1],s+80+10,r+e,r+e+50,`darktimber`)}else{let s=a[4]>0?a[1]:a[1]-80;t.box(s,o[0],s+80,o[1],r,r+e,i),n||t.box(s-10,o[0],s+80+10,o[1],r+e,r+e+50,`darktimber`)}})})}if((l===`veranda`||l===`porch`)&&[[c.x0,c.y0],[c.x1-230,c.y0],[c.x0,c.y1-230],[c.x1-230,c.y1-230]].forEach(e=>t.box(e[0],e[1],e[0]+230,e[1]+230,r,h,`plaster`)),!Ct.has(l)){let t=s.within?w[s.within]:void 0,n=t?L(t):null;s.walls!==!1&&[[!0,c.y0,c.x0,c.x1],[!0,c.y1,c.x0,c.x1],[!1,c.x0,c.y0,c.y1],[!1,c.x1,c.y0,c.y1]].forEach(e=>{if(n&&(e[0]?e[1]===n.y0||e[1]===n.y1:e[1]===n.x0||e[1]===n.x1))return;s.under_stairs&&k.add((e[0]?`h`:`v`)+e[1]);let t=!1;v&&(t=e[0]?e[1]===v.y0||e[1]===v.y1:e[1]===v.x0||e[1]===v.x1),A(e[0],e[1],e[2],e[3],t?i:a)}),d.push({id:s.id,label:s.label&&s.label!==`unreadable`?s.label:s.id,level:e.name,type:l,x0:c.x0,y0:c.y0,x1:c.x1,y1:c.y1,e:r,top:s.under_stairs?r+2e3:l===`stair`&&!s.within&&e.stairs?.length?r+f-1:h}),m[s.id]=B((c.x0+c.x1)/2,(c.y0+c.y1)/2,r)}if(l===`steps`){let n=0;if(S.forEach(e=>{e.type!==`steps`&&(n+=Be(c,L(e)))}),n>.5*(c.x1-c.x0)*(c.y1-c.y0)){d.push({id:s.id,label:s.label??s.id,level:e.name,type:l,x0:c.x0,y0:c.y0,x1:c.x1,y1:c.y1,e:r-(s.drop??0),top:h});let n=(c.x0+c.x1)/2,i=(c.y0+c.y1)/2;t.box(n-110,i-110,n+110,i+110,h-25,h,`emissive`),y({a:[n,i,h-60],I:1,rad:4,cin:.85,cout:.3,room:d.length-1})}}if(l!==`balcony`&&l!==`steps`){let e=0;S.forEach(t=>{t.type!==`steps`&&(e+=Be(c,L(t)))}),e<.5*(c.x1-c.x0)*(c.y1-c.y0)&&J({x0:c.x0-100,y0:c.y0-100,x1:c.x1+100,y1:c.y1+100},b.get(g[n+1]?.id??``)??[]).forEach(e=>t.box(e.x0,e.y0,e.x1,e.y1,h,r+f,`roof`,`floor`))}});let ne={};(e.openings??[]).forEach(e=>{let t=w[e.room];if(!t)return;let n=L(t),i=e.side??`south`,a=e.offset??0,o=e.width??900,s=i===`south`||i===`north`,c=s?i===`south`?n.y0:n.y1:i===`west`?n.x0:n.x1,l=s?n.x0+a:n.y0+a,u=e.type===`window`,d=r+(u?e.sill??900:0),f=d+(e.height??(u?1200:2100)),p=(s?`h`:`v`)+c;(ne[p]??=[]).push({a:l,b:l+o,zb:d,zt:f,win:u,leaf:!u&&e.leaf!==!1&&e.leaf!==`closed`&&e.leaf!==`slide`&&e.leaf!==`lift`,slide:!u&&e.leaf===`slide`,closed:e.leaf===`closed`,lift:e.leaf===`lift`,col:e.color,inward:i===`south`||i===`west`?1:-1,curtain:e.curtain!==!1,cloth:typeof e.curtain==`string`?e.curtain:void 0,frame:e.frame,trim:e.trim,frosted:e.glass===`frosted`,style:e.style,lining:e.lining,sash:e.sash,blind:e.blind,architrave:e.architrave,sheer:e.sheer,drape:e.drape,rod:e.rod,wide:e.drape_wide,short:e.curtain_drop===`sill`,panes:e.panes,exhaust:e.exhaust,fan:e.fan,shut:e.closed_pane,hinge:e.hinge,open:e.open,grille:e.grille})});let j=(e,n,r,i,a,o)=>{let s=o/2;if(!(r-n<1||a-i<1)){if(k.has((e.hor?`h`:`v`)+e.c)){let o=t=>Math.min(a,(e.hor?O(t,e.c):O(e.c,t))?.under??a),l=[],u=Math.max(1,Math.ceil((r-n)/45));for(let e=u;e>=0;e--){let t=n+(r-n)*e/u;l.push([t,Math.max(i+1,o(t)+2)])}t.prism(e.hor?`x`:`y`,e.c-s,e.c+s,[[n,i],[r,i],...l],c??`plaster`);for(let n=1;n<l.length;n++){let r=l[n][0],a=l[n-1][0],o=Math.max(l[n][1],l[n-1][1]);t.solids.push(e.hor?{x0:r,x1:a,y0:e.c-s,y1:e.c+s,z0:i,z1:o}:{x0:e.c-s,x1:e.c+s,y0:r,y1:a,z0:i,z1:o})}}else e.hor?t.box(n,e.c-s,r,e.c+s,i,a,`plaster`):t.box(e.c-s,n,e.c+s,r,i,a,`plaster`)}},M=(e,n,r,i,a,o,s,c)=>{e.hor?t.box(n,e.c+i,r,e.c+a,o,s,c):t.box(e.c+i,n,e.c+a,r,o,s,c)};Object.keys(E).forEach(e=>{let t=E[e],n=t.segs.sort((e,t)=>e.a-t.a),i=[];n.forEach(e=>{let t=i[i.length-1];t&&e.a<=t.b+1?(t.b=Math.max(t.b,e.b),t.t=Math.max(t.t,e.t)):i.push({...e})});let a=(ne[e]??[]).slice().sort((e,t)=>e.a-t.a);i.forEach(e=>{let n=e.t,i=n/2,o=e.b+i,s=e.a-i;a.forEach(a=>{if(a.b<=e.a||a.a>=e.b)return;let o=Math.max(a.a,e.a),c=Math.min(a.b,e.b);if(o>s&&j(t,s,o,r,h,n),a.zb>r&&j(t,o,c,r,a.zb,n),a.zt<h&&j(t,o,c,a.zt,h,n),a.win&&a.lining){let e=a.inward,n=e>0?-i-15:-i-60,r=e>0?i+60:i+15,s=a.frame??`frame`,l=s===`teak`?`teak_h`:s,u=e*(i-10);M(t,o-4,c+4,n,r,a.zb-4,a.zb+35,l),M(t,o-4,c+4,n,r,a.zt-35,a.zt+4,l),M(t,o-4,o+35,n,r,a.zb+35,a.zt-35,s),M(t,c-35,c+4,n,r,a.zb+35,a.zt-35,s),M(t,o+35,c-35,u-4,u+4,a.zb+35,a.zt-35,`glass`)}else if(a.win){M(t,o,c,-8,8,a.zb,a.zt,a.frosted?`frosted`:`glass`);let e=a.frame??`frame`;a.trim&&(M(t,o-60,o+4,-i-15,i+15,a.zb,a.zt+60,a.trim),M(t,c-4,c+60,-i-15,i+15,a.zb,a.zt+60,a.trim),M(t,o+4,c-4,-i-15,i+15,a.zt-4,a.zt+60,a.trim===`teak`||a.trim===`mahogany`?a.trim+`_h`:a.trim));let n=a.sash?70:55,s=a.sash&&(e===`teak`||e===`mahogany`)?e+`_h`:e;if(a.sash){let e=a.zb+(a.zt-a.zb)*.47;M(t,o+n,c-n,-35,35,e-50,e+50,s)}if(a.blind===`zebra`){let e=a.inward,n=(n,r,i,a,s)=>M(t,o+12,c-12,Math.min(e*i,e*a),Math.max(e*i,e*a),n,r,s);n(a.zt-80,a.zt-5,45,110,`#e4ddcf`);for(let e=a.zt-80;e>a.zb+40;e-=125)n(Math.max(a.zb+25,e-80),e,62,65,`#e4ddcf`)}M(t,o,c,-35,35,a.zb,a.zb+n,s),M(t,o,c,-35,35,a.zt-n,a.zt,s),M(t,o,o+n,-35,35,a.zb,a.zt,e),M(t,c-n,c,-35,35,a.zb,a.zt,e);let l=o,d=c;if(a.panes){let r=a.panes,i=.7,s=(c-o)/(a.exhaust?r-1+i:r),u=a.exhaust===`start`?o-.30000000000000004*s:o;if(a.shut){let e=a.shut===`start`?o:u+(r-1)*s,n=a.shut===`start`?u+s:c,i=a.inward;M(t,e,n,Math.min(i*14,i*30),Math.max(i*14,i*30),a.zb,a.zt,`#efece4`),a.shut===`start`?l=n:d=e}for(let i=1;i<r;i++){let r=u+i*s;M(t,r-n/2,r+n/2,-35,35,a.zb,a.zt,e)}if(a.exhaust){let r=a.exhaust===`start`?o+n:c-i*s+n/2,l=a.exhaust===`start`?o+i*s-n/2:c-n,u=a.zb+n,d=a.zt-n,f=a.fan===`next`?a.exhaust===`start`?l+n/2+s/2:r-n/2-s/2:(r+l)/2,p=u+125;M(t,r,l,-43,43,u,u+28,e),M(t,r,l,-43,43,d-28,d,e),M(t,r,r+28,-43,43,u+28,d-28,e),M(t,l-28,l,-43,43,u+28,d-28,e),M(t,f-80,f+80,-26,26,p-80,p+80,`#8d8f92`),M(t,f-58,f+58,-30,30,p-58,p+58,`#3c3e42`);for(let e of[-36,0,36])M(t,f-58,f+58,-33,33,p+e-5,p+e+5,`#8d8f92`)}}else if(c-o>1100){let r=(o+c)/2;M(t,r-n/2,r+n/2,-35,35,a.zb,a.zt,e)}if(a.architrave){let e=a.inward,r=a.architrave,s=r===`teak`?`teak_h`:r,u=a.shut===`start`,f=a.shut===`end`,p=u?l+n/2:o-70,m=f?d-n/2:c+70,h=u?p:o-4,g=f?m:c+4,_=(n,r,i,a,o,s,c)=>M(t,n,r,Math.min(e*i,e*a),Math.max(e*i,e*a),o,s,c);for(let[e,t,n,r]of[[a.zt,a.zt+70,a.zt+70-16,a.zt+70],[a.zb-70,a.zb,a.zb-70,a.zb-70+16]])_(p,m,i-4,i+18,e,t,s),_(p,m,i+18,i+28,n,r,s);for(let[e,t,n,s]of[...u?[]:[[o-70,o,o-70,o-70+16]],...f?[]:[[c,c+70,c+70-16,c+70]]])_(e,t,i-4,i+18,a.zb,a.zt,r),_(n,s,i+18,i+28,a.zb-70+16,a.zt+70-16,r);_(h,g,35,i+14,a.zt-10,a.zt+4,s),_(h,g,35,i+14,a.zb-4,a.zb+10,s),u||_(o-4,o+10,35,i+14,a.zb+10,a.zt-10,r),f||_(c-10,c+4,35,i+14,a.zb+10,a.zt-10,r),_(o-20,c+20,-i-40,0,a.zb-30,a.zb,`sill`)}else a.sash||M(t,o-20,c+20,-i-40,i+40,a.zb-30,a.zb,`sill`);a.blind===`roman`&&u.push({roman:!0,hor:t.hor,c:t.c,a:l,b:d,zb:a.zb,zt:a.zt,e:r,hw:i,inward:a.inward}),a.curtain&&u.push({cloth:a.cloth,drape:a.drape,rod:a.rod,wide:a.wide,track:h-182,sheer:a.sheer,short:a.short,hor:t.hor,c:t.c,a:o,b:c,zb:a.zb,zt:a.zt,e:r,hw:i,inward:a.inward})}else{let e=a.frame??`darktimber`;if((a.leaf||a.closed||a.slide||a.lift)&&(M(t,o-60,o+4,-i-15,i+15,r,a.zt+60,e),M(t,c-4,c+60,-i-15,i+15,r,a.zt+60,e),M(t,o-60,c+60,-i-15,i+15,a.zt-4,a.zt+60,e===`mahogany`?`mahogany_h`:e)),a.frame&&!a.leaf&&!a.closed&&!a.slide&&!a.lift){let n=a.inward,s=n>0?-i-15:-i-115,l=n>0?i+115:i+15;M(t,o-45,o+4,s,l,r,a.zt+45,e),M(t,c-4,c+45,s,l,r,a.zt+45,e),M(t,o+4,c-4,s,l,a.zt-4,a.zt+45,e===`teak`?`teak_h`:e)}if(a.closed&&M(t,o,c,-22,22,r,a.zt,a.col??`metal`),a.lift&&l.push({kind:`lift`,col:a.col,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.grille){let e=-a.inward*(i-14),n=Math.round((c-o)/115),s=Math.round((a.zt-r)/155),l=`#2b2b2d`;for(let i=0;i<=n;i++){let s=o+10+(c-o-20)*i/n;M(t,s-5,s+5,e-5,e+5,r+10,a.zt-6,l)}for(let n=0;n<=s;n++){let i=r+16+(a.zt-r-28)*n/s;M(t,o+5,c-5,e-4,e+4,i-5,i+5,l)}}a.leaf&&l.push({kind:`leaf`,col:a.col,hinge:a.hinge,open:a.open,style:a.style,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.slide&&(l.push({kind:`slide`,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.curtain&&u.push({cloth:a.cloth,drape:a.drape,rod:a.rod,wide:a.wide,track:h-182,sheer:a.sheer,door:!0,hor:t.hor,c:t.c,a:o,b:c,zb:r,zt:a.zt,e:r,hw:i,inward:a.inward}))}s=Math.max(s,c)}),o>s&&j(t,s,o,r,h,n)})}),(e.walls??[]).forEach(e=>{let n=(e.thickness??a)/2,i=r+(e.base??0);t.box(Math.min(e.from[0],e.to[0])-n,Math.min(e.from[1],e.to[1])-n,Math.max(e.from[0],e.to[0])+n,Math.max(e.from[1],e.to[1])+n,i,i+(e.height??h-r),e.finish??`plaster`)});let re=e=>{let t=e.wall_finish??{};return[`south`,`north`,`west`,`east`].flatMap(n=>t[n]?[[n,t[n]]]:c&&!Ct.has(e.type??`default`)&&!e.within&&e.walls!==!1?[[n,c]]:[])};x.forEach(e=>re(e).forEach(([n,o])=>{let s=L(e),l=n===`south`||n===`north`,u=n===`south`?s.y0:n===`north`?s.y1:n===`west`?s.x0:s.x1,d=n===`south`||n===`west`?1:-1,f=(v&&(l?u===v.y0||u===v.y1:u===v.x0||u===v.x1)?i:a)/2,p=(n,r,i,a,o,s)=>{if(e.within&&r-n>1){let e=Math.max(1,Math.ceil((r-n)/45)),c=u+d*(f+o),p=[],m=!1;for(let t=e;t>=0;t--){let o=n+(r-n)*t/e,s=Math.min(a,((l?O(o,c):O(c,o))?.under??a)+2);s>i+1&&(m=!0),p.push([o,Math.max(i+.5,s)])}m&&t.prism(l?`x`:`y`,Math.min(u+d*f,u+d*(f+o)),Math.max(u+d*f,u+d*(f+o)),[[n,i],[r,i],...p],s)}else r-n>1&&a-i>1&&t.prism(l?`x`:`y`,Math.min(u+d*f,u+d*(f+o)),Math.max(u+d*f,u+d*(f+o)),[[n,i],[r,i],[r,a],[n,a]],s)},m=o.startsWith(`tile_`),g=o===c?2:8,_=(e,t,n)=>{m||o===c?p(e,t,r,n,g,o):(p(e,t,r,r+100,14,`#f1efe9`),p(e,t,r+100,n,8,o))},y=(e,t)=>_(e,t,h),b=l?s.x0:s.y0,x=l?s.x1:s.y1,S=b;(ne[(l?`h`:`v`)+u]??[]).slice().sort((e,t)=>e.a-t.a).forEach(e=>{let t=!e.win&&e.zt>=h-1,n=e.a+(t?a/2:0),r=e.b-(t?a/2:0);if(r<=b||n>=x)return;n>S&&y(S,n);let i=Math.max(n,b),s=Math.min(r,x);e.win&&_(i,s,e.zb),p(i,s,e.zt,h,g,o),S=Math.max(S,r)}),x>S&&y(S,x)})),(e.stairs??[]).forEach(e=>{let n=_[e.to],i=n?n.elevation??0:r+f,a=pe(e,r,i);if((a.prisms??[]).forEach(e=>t.prism(e.axis,e.a,e.b,e.pts,e.mat)),c){let{x0:e,y0:n,x1:r,y1:s}=a.hole,l=i-o,u=i;t.prism(`y`,e,e+2,[[n,l],[s,l],[s,u],[n,u]],c),t.prism(`y`,r-2,r,[[n,l],[s,l],[s,u],[n,u]],c),t.prism(`x`,s-2,s,[[e,l],[r,l],[r,u],[e,u]],c)}(a.tubes??[]).forEach(e=>t.tube(e.pts,e.r,`railsteel`,e.bend)),(a.solids??[]).forEach(e=>t.solids.push({x0:e[0],y0:e[1],x1:e[2],y1:e[3],z0:e[4],z1:e[5]})),a.parts.forEach(e=>{let n=e.b,r={tread:`granite`,body:`plaster`,glass:`balustrade`,wood:`darktimber`,post:`darktimber`,steplight:`emissive`}[e.k];t.box(n[0],n[1],n[2],n[3],n[4],n[5],r,e.k===`tread`||e.k===`body`?`floor`:e.k===`glass`||e.k===`post`?`solid`:`none`)})}),(e.canopies??[]).forEach(e=>{let n=L(e),i=r+(e.z??0);t.box(n.x0,n.y0,n.x1,n.y1,i,i+(e.thickness??60),`canopy`),t.box(n.x0,n.y0,n.x1,n.y0+60,i-60,i,`frame`),t.box(n.x0,n.y1-60,n.x1,n.y1,i-60,i,`frame`)}),(e.pergolas??[]).forEach(e=>{let n=L(e),i=r+(e.z??2700),a=e.beam??150,o=e.spacing??1e3;t.box(n.x0,n.y0,n.x1,n.y0+a,i-220,i,`frame`),t.box(n.x0,n.y1-a,n.x1,n.y1,i-220,i,`frame`),t.box(n.x0,n.y0,n.x0+a,n.y1,i-220,i,`frame`),t.box(n.x1-a,n.y0,n.x1,n.y1,i-220,i,`frame`);let s=Math.max(1,Math.round((n.x1-n.x0)/o));for(let e=1;e<s;e++){let r=n.x0+(n.x1-n.x0)*e/s;t.box(r-a/2,n.y0,r+a/2,n.y1,i-220,i,`frame`)}let c=Math.max(1,Math.round((n.y1-n.y0)/(o*1.6)));for(let e=1;e<c;e++){let r=n.y0+(n.y1-n.y0)*e/c;t.box(n.x0,r-50,n.x1,r+50,i-120,i,`frame`)}e.glass!==!1&&t.box(n.x0,n.y0,n.x1,n.y1,i,i+14,`canopy`)}),x.forEach(n=>{let o=n.type??`default`;if(Ct.has(o))return;let s=d.findIndex((e,t)=>t>=te&&e.id===n.id);if(s<0)return;if(o===`lift`){let e=L(n),r=(e.x0+e.x1)/2,i=(e.y0+e.y1)/2;t.box(r-300,i-300,r+300,i+300,h-25,h,`emissive`),y({a:[r,i,h-60],I:.9,rad:3.2,cin:.85,cout:.3,room:s});return}if(n.within){let e=L(n),r=(e.x0+e.x1)/2+40,i=n.under_stairs?e.y1-600:e.y0+330,a=Math.min(h,n.under_stairs?O(r,i)?.under??h:h);t.box(r-90,i-90,r+90,i+90,a-20,a,`emissive`),y({a:[r,i,a-50],I:.9,rad:3.4,cin:.7,cout:-.1,room:s});return}let c=L(n),l=c.x0+60,u=c.x1-60,f=c.y0+60,m=c.y1-60,g=u-l,_=m-f;if(n.open_ceiling){let e={up:Tt,down:wt,north:new p(0,0,-1),south:new p(0,0,1),east:new p(1,0,0),west:new p(-1,0,0)};t.box(l-2,f-2,u+2,m+2,h-4,h,`ceiling:`+n.open_ceiling.color),n.open_ceiling.lights.forEach(t=>{let n=e=>[c.x0+e[0],c.y0+e[1],r+e[2]],i=t.aim===`all`;y({a:n(t.from),b:t.to&&n(t.to),dir:i?wt:e[t.aim??`down`],cin:i?-1:.6,cout:i?-1.01:-.3,I:t.intensity??.8,rad:t.reach??4,col:new C(t.color??`#ffe0b8`),room:s})})}else if(n.grid_ceiling){let e=r+n.grid_ceiling.height,o=n.grid_ceiling.cove,d=90+(v&&(o===`east`?c.x1===v.x1:o===`west`?c.x0===v.x0:o===`north`?c.y1===v.y1:c.y0===v.y0)?(i-a)/2:0),p=l+(o===`west`?d:0),h=u-(o===`east`?d:0),g=f+(o===`south`?d:0),_=m-(o===`north`?d:0),b=(e,t)=>{let n=(e+t)/2,r=[];for(let i=n-Math.floor((n-e)/600)*600;i<t;i+=600)i-e>60&&t-i>60&&r.push(i);return r},x=b(p,h),S=b(g,_);t.box(p,g,h,_,e,e+20,`ceiling_tile`),t.box(l-2,f-2,u+2,m+2,e+170,e+180,`ceiling`),x.forEach(n=>t.box(n-12,g,n+12,_,e-4,e,`#9a9082`)),S.forEach(n=>t.box(p,n-12,h,n+12,e-5,e,`#9a9082`));let C=h-p>1500?2:1,w=_-g>1500?2:1,T=(e,t)=>{let n=t.slice(1).map((e,n)=>(e+t[n])/2);return n.length?n.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t):e};for(let n=0;n<C;n++)for(let r=0;r<w;r++){let i=T(p+(h-p)*(n+.5)/C,x),a=T(g+(_-g)*(r+.5)/w,S);for(let n=0;n<8;n++)for(let r of[-1,1])for(let[o,s,c]of[[62,5,`trim_white`],[48,7,`emissive`]]){let l=o/8,u=o*Math.cos(Math.asin((n+.5)/8));t.box(i-u,r>0?a+n*l:a-(n+1)*l,i+u,r>0?a+(n+1)*l:a-n*l,e-s,e,c===`trim_white`?`#f4f2ec`:c)}y({a:[i,a,e-30],I:2.4/(C*w)+.35,rad:4.6,cin:.8,cout:.1,room:s})}if(o){let n=o===`east`||o===`west`,r=o===`east`?h+40:o===`west`?p-40:o===`north`?_+40:g-40,i=n?[r,f+80,e+60]:[l+80,r,e+60],a=n?[r,m-80,e+60]:[u-80,r,e+60];n?t.box(r-14,f+20,r+14,m-20,e+40,e+52,`emissive`):t.box(l+20,r-14,u-20,r+14,e+40,e+52,`emissive`),y({a:i,b:a,dir:wt,cin:.75,cout:.1,I:1.1,rad:3.2,col:yt,room:s})}y({a:[l+300,(f+m)/2,e-1500],b:[u-300,(f+m)/2,e-1500],dir:Tt,cin:.3,cout:-.4,I:.45,rad:4,room:s})}else if(n.plain_ceiling){let e=r+n.plain_ceiling,i=(f+m)/2,a=Math.max(1,Math.round(g/1900));t.box(l-2,f-2,u+2,m+2,e,h,`ceiling`);for(let n=0;n<a;n++){let r=l+g*(n+.5)/a;for(let n=0;n<6;n++){let a=85*Math.cos(Math.asin((n+.5)/6)),o=85/6;for(let s of[-1,1])t.box(r-a,s>0?i+n*o:i-(n+1)*o,r+a,s>0?i+(n+1)*o:i-n*o,e-8,e,`emissive`)}y({a:[r,i,e-30],I:1.25,rad:4.8,cin:.75,cout:0,col:bt,room:s})}y({a:[l+500,i,e-1500],b:[u-500,i,e-1500],dir:Tt,cin:.3,cout:-.4,I:.5,rad:4.2,col:bt,room:s})}else if(o!==`stair`){let i=Math.round(Math.min(560,Math.max(260,Math.min(g,_)*.18))),a=h,d=h-180;t.box(l,f,u,f+i,d,a,`ceiling`),t.box(l,m-i,u,m,d,a,`ceiling`),t.box(l,f+i,l+i,m-i,d,a,`ceiling`),t.box(u-i,f+i,u,m-i,d,a,`ceiling`);let p=o===`kitchen`;p||(t.box(l+i,f+i-20,u-i,f+i,a-70,a-30,`emissive`),t.box(l+i,m-i,u-i,m-i+20,a-70,a-30,`emissive`),t.box(l+i-20,f+i,l+i,m-i,a-70,a-30,`emissive`),t.box(u-i,f+i,u-i+20,m-i,a-70,a-30,`emissive`));let v=a-50,b=(e,t,n,r)=>y({a:[e,t,v],b:[n,r,v],dir:Tt,cin:.35,cout:-.45,I:.55,rad:4.2,col:yt,room:s});if(!p)b(l+i,f+i-10,u-i,f+i-10),b(l+i,m-i+10,u-i,m-i+10),b(l+i-10,f+i,l+i-10,m-i),b(u-i+10,f+i,u-i+10,m-i);else{let a=(f+m)/2,o=d-1300,p=l+i+400,h=u-i-400;[a-330,a+330].forEach(e=>{t.box(p,e-25,h,e+25,d-12,d,`trim`),t.box(p+20,e-15,h-20,e+15,d-14,d-12,`emissive`),y({a:[p,e,d-30],b:[h,e,d-30],dir:wt,cin:.8,cout:.2,I:1.1,rad:4.5,col:bt,room:s})}),y({a:[l+500,a,o],b:[u-500,a,o],dir:Tt,cin:.3,cout:-.4,I:.5,rad:4.2,col:bt,room:s}),(e.furniture??[]).filter(e=>e.room===n.id&&e.type===`wall_cabinet`).forEach(e=>{let n=c.x0+(e.at?.[0]??0),i=c.y0+(e.at?.[1]??0),a=e.size?.[0]??600,o=e.size?.[1]??350,l=a>=o,u=n+a/2,d=i+o/2,f=r+1385;t.box(l?n+40:u-12,l?d-12:i+40,l?n+a-40:u+12,l?d+12:i+o-40,f,f+12,`emissive`),y({a:[l?n+40:u,l?d:i+40,f-20],b:[l?n+a-40:u,l?d:i+o-40,f-20],dir:wt,cin:.5,cout:-.2,I:.8,rad:2.2,col:bt,room:s})})}let x=(e,n)=>{t.box(e-55,n-55,e+55,n+55,d-8,d,`trim`),t.box(e-40,n-40,e+40,n+40,d-10,d-8,`emissive`),y({a:[e,n,d-30],I:p?1.5:1.15,rad:4.8,cin:.92,cout:.45,col:p?bt:void 0,room:s})},S=Math.max(1,Math.round((g-2*i)/1100)),C=Math.max(1,Math.round((_-2*i)/1100));for(let e=0;e<=S;e++){let t=l+i/2+(g-i)*e/S;x(t,f+i/2),x(t,m-i/2)}for(let e=1;e<C;e++){let t=f+i/2+(_-i)*e/C;x(l+i/2,t),x(u-i/2,t)}}else y({a:[l+300,(f+m)/2,h-60],b:[u-300,(f+m)/2,h-60],I:1.1,rad:5.5,cin:.55,cout:-.3,room:s})}),(e.stairs??[]).forEach(e=>{let t=_[e.to],n=t?t.elevation??0:r+f;pe(e,r,n).parts.filter(e=>e.k===`steplight`).forEach(e=>y({a:[(e.b[0]+e.b[2])/2,(e.b[1]+e.b[3])/2,(e.b[4]+e.b[5])/2],dir:Tt,I:.28,rad:2.2,cin:.5,cout:-.3,col:xt}))}),(e.openings??[]).forEach(e=>{if(e.type===`window`)return;let n=w[e.room];if(!n||!v)return;let a=L(n),o=e.side??`south`,s=e.offset??0,c=e.width??900,l=o===`south`||o===`north`,u=o===`south`?a.y0:o===`north`?a.y1:o===`west`?a.x0:a.x1;if(!(l?u===v.y0||u===v.y1:u===v.x0||u===v.x1))return;let d=o===`east`?1:o===`west`?-1:0,f=o===`north`?1:o===`south`?-1:0,m=(l?a.x0:a.y0)+s+c/2,h=i/2+90,g=l?m:u+d*h,_=l?u+f*h:m;ee.some(e=>{let t=L(e);return g>t.x0&&g<t.x1&&_>t.y0&&_<t.y1})||(y({a:[g,_,r+2200],dir:new p(d*.55,-.85,-f*.55),I:1.5,rad:7,cin:.35,cout:-.35,col:St,ext:!0}),t.box(g-(l?90:25),_-(l?25:90),g+(l?90:25),_+(l?25:90),r+2250,r+2330,`emissive`))});let ie=(e,n,r,i)=>{let a=Math.max(1,Math.round((e.x1-e.x0)/r)),o=Math.max(1,Math.round((e.y1-e.y0)/r));for(let r=0;r<a;r++)for(let s=0;s<o;s++){let c=e.x0+(e.x1-e.x0)*(r+.5)/a,l=e.y0+(e.y1-e.y0)*(s+.5)/o;t.box(c-60,l-60,c+60,l+60,n-14,n,`emissive`),y({a:[c,l,n-30],I:i,rad:7.5,cin:.8,cout:.3,col:St,ext:!0})}};(e.canopies??[]).forEach(e=>ie(L(e),r+(e.z??0),2200,1.6)),x.forEach(e=>{if(e.type===`porch`||e.type===`veranda`){let t=L(e);ie({x0:t.x0+200,x1:t.x1-200,y0:t.y0+200,y1:t.y1-200},h,2400,1.5)}})}),{doors:l,curtains:u,rooms:d,fixtures:f,spots:m,levelElev:h}}function Dt(e,t){if(!e.origin||!e.size)return!0;let n=L(e),r=e.z??0,i=e.height??100,a=r+i,o=e.finish??`plaster`,s=n.x1-n.x0>=n.y1-n.y0;switch(e.type){case`box`:return t.box(n.x0,n.y0,n.x1,n.y1,r,a,o,e.solid===!1?`none`:void 0),!0;case`surround`:{let i=e.border??150,c=s?n.x0:n.y0,l=s?n.x1:n.y1,u=(e,r,i,a)=>s?t.box(e,n.y0,r,n.y1,i,a,o,`none`):t.box(n.x0,e,n.x1,r,i,a,o,`none`);return u(c,l,r,r+i),u(c,l,a-i,a),u(c,c+i,r+i,a-i),u(l-i,l,r+i,a-i),!0}case`ladder`:{let c=e.count??8,l=s?n.x0:n.y0,u=s?n.x1:n.y1,d=(e,r,i,a)=>s?t.box(e,n.y0,r,n.y1,i,a,o,`none`):t.box(n.x0,e,n.x1,r,i,a,o,`none`);d(l,l+90,r,a),d(u-90,u,r,a);for(let e=1;e<=c;e++){let t=r+i*e/(c+1);d(l+90,u-90,t-35,t+35)}return!0}case`rail`:{let i=s?n.x0:n.y0,c=s?n.x1:n.y1,l=Math.max(2,e.count??5),u=e.bars?40:70,d=(e,r,i,a,c=0)=>s?t.box(e,n.y0+c,r,n.y1-c,i,a,o,`none`):t.box(n.x0+c,e,n.x1-c,r,i,a,o,`none`);d(i,c,a-u,a),d(i,c,r+(e.bars?80:0),r+(e.bars?110:u));for(let e=0;e<l;e++){let t=i+(c-i-u)*e/(l-1);d(t,t+u,r,a-u)}if(e.bars)for(let t=i+e.bars;t<c-20;t+=e.bars)d(t-7,t+7,r+110,a-u,12);return t.solids.push({x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1,z0:r,z1:a}),!0}case`glass_canopy`:{let[i,o]=e.grid??[4,1],[s,c,l,u]=e.overhang??[0,0,0,0],d=(e,i=60)=>t.box(e,n.y0,e+i,n.y1,r,a,`frame`,`none`),f=(e,i=60)=>t.box(n.x0,e,n.x1,e+i,r,a,`frame`,`none`);d(n.x0,90),d(n.x1-90,90),f(n.y0,90),f(n.y1-90,90);for(let e=1;e<i;e++)d(n.x0+(n.x1-n.x0)*e/i-30);for(let e=1;e<o;e++)f(n.y0+(n.y1-n.y0)*e/o-30);return t.box(n.x0-s,n.y0-c,n.x1+l,n.y1+u,a,a+14,`canopy_frost`,`none`),(e.posts??[]).forEach(([e,n,i])=>t.box(e-40,n-40,e+40,n+40,i,r,`frame`,`solid`)),!0}}return!1}function Ot(e,t,n){let r=e.site?.front;if(t.box(-6e4,r?0:-5250,8e4,6e4,-260,-200,`grass`,`floor`),r?Ge(r,e,t):t.box(-6e4,-45e3,8e4,-5250,-260,-120,`road`,`floor`),(e.outbuildings??[]).forEach(e=>{if(e.style===`paved`&&!(r&&e.id===`driveway`)&&e.origin&&e.size){let n=L(e),r=e.z??0;t.box(n.x0,n.y0,n.x1,n.y1,r-60,r,`paver`,`floor`)}}),(e.facade_features??[]).forEach(e=>{if(!e.origin||!e.size||Dt(e,t))return;let r=L(e),i=e.z??0;if(t.box(r.x0,r.y0,r.x1,r.y1,i,i+(e.height??3e3),e.finish??(e.type===`stone_pillar`?`stone`:`plaster`)),e.type===`stone_pillar`){let e=(r.x0+r.x1)/2;t.box(e-130,r.y0-70,e+130,r.y0,i+120,i+200,`emissive`),n.push({a:B(e,r.y0-90,i+160),b:B(e,r.y0-90,i+160),dir:new p(0,1,0),cin:.6,cout:0,I:1.8,rad:6.5,col:St,ext:!0,room:-1})}}),(e.context_buildings??[]).forEach(e=>{let n=e.origin[0],i=e.origin[1],a=n+e.size[0],o=i+e.size[1],s=e.height??9e3;t.box(n,i,a,o,r?-2500:0,s,`plaster`),[2850,5850].forEach(e=>t.box(n-250,i-350,a+250,i+80,e,e+300,`darktimber`,`none`)),t.box(n-200,i-200,a+200,o+200,s,s+200,`roof`,`none`);for(let e=0;e<3;e++){let r=n+900+e*2300;[[700,1900],[3700,1900],[6700,1900]].forEach(e=>{t.box(r,i-25,r+1500,i+5,e[0],e[0]+e[1],`glass`,`none`),t.box(r-50,i-40,r+1550,i,e[0]-50,e[0],`frame`,`none`)})}}),r)return;let i=(n,r,i,a)=>{if(t.box(n,i,r,a,-200,450,`plaster`),t.box(n+120,i+120,r-120,a-120,440,470,`soil`,`none`),e.defaults?.front_planter_fill===!1)return;let o=Math.max(1,Math.round((r-n)/900));for(let e=0;e<o;e++){let s=n+(r-n)*(e+.5)/o,c=(i+a)/2,l=380+e*137%5*70;t.sphere(s,c,450+l,l,`leaf`,1.1)}},a=(e.outbuildings??[]).find(e=>e.id===`driveway`&&e.origin&&e.size),o=a?L(a).x1+170:10150;i(-1400,4300,-5200,-4350),i(o+150,o+3050,-5200,-4350),i(-1400,200,-4350,-1200),t.box(o,-5200,o+115,-300,0,1050,`plaster`)}var kt=40,At=new C(1,.86,.68),jt=`
uniform vec4 uRR[${kt}]; uniform vec4 uRI[${kt}]; uniform vec2 uRS[${kt}]; uniform vec2 uEx;
uniform sampler2D uLT; uniform int uNR; uniform float uLights; uniform float uExtL; uniform vec3 uLightCol; uniform float uRoomK; uniform float uIndoor;
varying vec3 vRW;
#ifdef ULTRA
layout(location = 1) out highp vec4 gAlb; layout(location = 2) out highp vec4 gNor;   // surface data for the ray tracer (src/ultra)
vec2 gOct(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * s; }
#endif
vec4 ltf(int i, int k) { int b = i * 4 + k; return texelFetch(uLT, ivec2(b & 1023, b >> 10), 0); }
void fxl(int i, vec3 P, vec3 N, vec3 V, inout vec3 dif, inout vec3 spc) {
  vec4 t0 = ltf(i, 0), t1 = ltf(i, 1), t2 = ltf(i, 2), t3 = ltf(i, 3);
  vec3 A = t0.xyz, AB = t1.xyz - A; float ab = dot(AB, AB);
  float u = ab > 1e-6 ? clamp(dot(P - A, AB) / ab, 0.0, 1.0) : 0.0;
  vec3 Ld = A + AB * u - P; float d2 = dot(Ld, Ld); float rad = t3.w; if (d2 > rad * rad) return;
  float d = sqrt(d2); vec3 l = Ld / max(d, 1e-4);
  float sp = smoothstep(t1.w, t0.w, dot(t2.xyz, -l)); if (sp <= 0.0) return;
  float wn = clamp((dot(N, l) + 0.25) / 1.25, 0.0, 1.0);
  float at = t2.w * sp / (d2 * 0.6 + 0.6) * (1.0 - smoothstep(0.55 * rad, rad, d));
  dif += t3.rgb * wn * at;
  vec3 hv = l + V; hv /= max(length(hv), 1e-4); spc += t3.rgb * pow(max(dot(N, hv), 0.0), 120.0) * at * step(0.0, dot(N, l));
}`,Mt=`
#ifdef ULTRA
{ // the ray tracer lights this pixel later, once, with shadows, bounced light and reflections
  vec3 Nw = normalize(inverseTransformDirection(normal, viewMatrix));
  reflectedLight.indirectDiffuse = vec3(0.0); reflectedLight.indirectSpecular = vec3(0.0);
  gAlb = vec4(sqrt(clamp(diffuseColor.rgb, 0.0, 1.0)), roughnessFactor); gNor = vec4(gOct(Nw) + 2.0, metalnessFactor, 1.0);
}
#else
{
  vec3 Pw = vRW; vec3 Nw = normalize(inverseTransformDirection(normal, viewMatrix)); vec3 Vw = normalize(cameraPosition - Pw);
  vec3 dif = vec3(0.0), spc = vec3(0.0), dex = vec3(0.0), sex = vec3(0.0); bool inR = false, inF = false; vec3 Pf = Pw + Nw * 0.06;   // Pf: a point just in front of the surface, so interior wall faces count as indoors
  for (int i = 0; i < ${kt}; i++) {
    if (i >= uNR) break; vec4 r = uRR[i]; vec4 f = uRI[i];
    if (Pw.x > r.x && Pw.x < r.z && Pw.z > r.y && Pw.z < r.w && Pw.y > f.x - 0.2 && Pw.y < f.y + 0.03) inR = true;
    if (Pf.x > r.x && Pf.x < r.z && Pf.z > r.y && Pf.z < r.w && Pf.y > f.x - 0.2 && Pf.y < f.y + 0.03) inF = true;
  }
  vec3 Q = inF ? Pf : Pw; float mg = inF ? 0.0 : 0.13;   // a surface that faces into a room takes the light of that room only, not of the room behind the wall
  for (int i = 0; i < ${kt}; i++) {
    if (i >= uNR) break; vec4 r = uRR[i]; vec4 f = uRI[i];
    if (Q.x < r.x - mg || Q.x > r.z + mg || Q.z < r.y - mg || Q.z > r.w + mg || Q.y < f.x - 0.2 || Q.y > f.y + 0.03) continue;
    int s0 = int(uRS[i].x), n0 = int(uRS[i].y);
    for (int j = 0; j < n0; j++) fxl(s0 + j, Pw, Nw, Vw, dif, spc);
    dif += vec3(0.05);
  }
  if (!inR && uExtL > 0.001) { int e0 = int(uEx.x), en = int(uEx.y); for (int j = 0; j < en; j++) fxl(e0 + j, Pw, Nw, Vw, dex, sex); }
  vec3 rl = (dif * uLights + dex * uExtL) * uLightCol;
  vec3 sl = (spc * uLights + sex * uExtL) * uLightCol;
  float gl = smoothstep(0.7, 0.2, roughnessFactor);
  reflectedLight.directSpecular += sl * gl * 0.6;
  reflectedLight.directDiffuse += diffuseColor.rgb * rl * uRoomK;
  float ik = inF ? uIndoor : 1.0;
  reflectedLight.indirectDiffuse *= ik; reflectedLight.indirectSpecular *= ik;
}
#endif`,Nt=class{u={uRR:{value:Array.from({length:kt},()=>new b)},uRI:{value:Array.from({length:kt},()=>new b)},uRS:{value:Array.from({length:kt},()=>new P)},uEx:{value:new P},uLT:{value:null},uNR:{value:0},uLights:{value:1},uExtL:{value:0},uLightCol:{value:At},uRoomK:{value:.9},uIndoor:{value:.06}};counts;constructor(e,t){let n=e.slice(0,kt),r=[];n.forEach((e,n)=>{let i=r.length;t.forEach(e=>{!e.ext&&e.room===n&&r.push(e)}),this.u.uRS.value[n].set(i,r.length-i),this.u.uRR.value[n].set(e.x0*V,-e.y1*V,e.x1*V,-e.y0*V),this.u.uRI.value[n].set(e.e*V,e.top*V,(e.x0+e.x1)*V/2,-(e.y0+e.y1)*V/2)}),this.u.uNR.value=n.length;let i=r.length;t.forEach(e=>{(e.ext||e.room<0||e.room>=kt)&&r.push(e)}),this.u.uEx.value.set(i,r.length-i);let a=Math.max(1,Math.ceil(r.length*4/1024)),o=new Float32Array(a*1024*4);r.forEach((e,t)=>{let n=t*16;o.set([e.a.x,e.a.y,e.a.z,e.cin,e.b.x,e.b.y,e.b.z,e.cout,e.dir.x,e.dir.y,e.dir.z,e.I,e.col.r,e.col.g,e.col.b,e.rad],n)});let c=new He(o,1024,a,s,y);c.minFilter=c.magFilter=H,c.generateMipmaps=!1,c.needsUpdate=!0,this.u.uLT.value=c,this.counts={fixtures:r.length,outdoor:r.length-i,rooms:n.length}}patch(e){if(!(e instanceof G)||e.transparent||e.userData.roomLit)return;e.userData.roomLit=!0;let t=this.u,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
`+jt).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (!(dot(normal, normal) > 1e-6)) normal = vec3(0.0, 0.0, 1.0);`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
if (!(dot(gl_FragColor.rgb, vec3(1.0)) < 3e4)) gl_FragColor.rgb = vec3(0.0);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
`+Mt)},e.customProgramCacheKey=()=>`roomlit`,e.needsUpdate=!0,this.patched.push(e)}patchGlow(e){if(!(e instanceof Pe)||e.transparent||e.userData.roomLit)return;e.userData.roomLit=!0;let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef ULTRA
layout(location = 1) out highp vec4 gAlb; layout(location = 2) out highp vec4 gNor;
#endif`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
#ifdef ULTRA
gAlb = vec4(0.0); gNor = vec4(0.0);
#endif`)},e.customProgramCacheKey=()=>`glow`,e.needsUpdate=!0,this.patched.push(e)}patched=[];setUltra(e){for(let t of this.patched){let n={...t.defines??{}};e?n.ULTRA=``:delete n.ULTRA,t.defines=n,t.needsUpdate=!0}}patchScene(e){e.traverse(e=>{let t=e;t.isMesh&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{this.patch(e),this.patchGlow(e)})})}update(e,t){this.u.uLights.value=+!!e,this.u.uExtL.value=t}},Pt=1.75,Ft=1700,It=2500,Lt=3.4,Rt=.74,zt=class{group=new I;liftsShut=!1;hinged=[];sliders=[];lifts=[];constructor(e,t){this.group.name=`doors`;let n=t.get(`door`),r=t.get(`metal`),i=t.get(`glass`),a=t.get(`frame`);for(let o of e){let e=o.b-o.a,s=o.hor?(o.a+o.b)/2:o.c,l=o.hor?o.c:(o.a+o.b)/2;if(o.kind===`lift`){let n=e/2+4,i=o.zt-o.e-10,a=t.get(o.col??`metal`),u=[0,1].map(()=>{let e=new W(le(new c(n*V,i*V,.04),n*V,i*V,.04),a);return e.castShadow=e.receiveShadow=!0,this.group.add(e),e}),d=new W(new c(.012,i*V,.05),r);d.position.set(0,0,0),u[0].add(d),this.lifts.push({def:o,panels:u,W:n,cx:s,cy:l,pos:0,wantOpen:!1}),this.poseLift(this.lifts[this.lifts.length-1])}else if(o.kind===`leaf`){let i=e>=1300,a=i?e/2-10:e-10,u=o.zt-o.e-20,d={def:o,leaves:(i?[{at:o.a+5,s:1},{at:o.b-5,s:-1}]:o.hinge===`end`?[{at:o.b-5,s:-1}]:[{at:o.a+5,s:1}]).map(e=>{let i=o.hor?e.at:o.c,s=o.hor?o.c:e.at,l=new I;if(l.position.copy(B(i,s,o.e+10)),o.style===`planks`)return this.planks(l,a*V,u*V,t),this.group.add(l),{pivot:l,hx:i,hy:s,s:e.s};if(o.style===`stepped_glass`)return this.stepped(l,a*V,u*V,t,(o.hor?1:-1)*o.inward*e.s),this.group.add(l),{pivot:l,hx:i,hy:s,s:e.s};if(o.style===`panels`||o.style===`six_panels`)return this.panels(l,a*V,u*V,t,o.style===`six_panels`),this.group.add(l),{pivot:l,hx:i,hy:s,s:e.s};let d=new W(le(new c(a*V,u*V,.045),a*V,u*V,.045),o.col?t.get(o.col):n);d.position.set(a*V/2,u*V/2,0),d.castShadow=d.receiveShadow=!0,l.add(d);for(let e of[-1,1]){let t=new W(new c(.13,.022,.02),r);t.position.set(a*V-.1,1,e*.04),l.add(t);let n=new W(new c(.05,.05,.012),r);n.position.set(a*V-.045,1,e*.03),l.add(n)}for(let e of[.25,1,1.9]){let t=new W(new x(.009,.009,.1,8),r);t.position.set(.008,e,0),l.add(t)}return this.group.add(l),{pivot:l,hx:i,hy:s,s:e.s}}),cx:s,cy:l,theta:0,omega:0,k:o.inward,wantOpen:!1};this.hinged.push(d),this.pose(d)}else{let t=e/2+20,n=o.zt-o.e-60,r=e=>{let r=new I,o=t*V,s=n*V,l=new W(new c(o,s,.012),i);l.position.set(o/2,s/2,0),r.add(l);let u=[[0,0,o,45*V],[0,s-45*V,o,45*V],[0,0,45*V,s],[o-45*V,0,45*V,s]];for(let e of u){let t=new W(new c(e[2],e[3],.04),a);t.position.set(e[0]+e[2]/2,e[1]+e[3]/2,0),t.castShadow=!0,r.add(t)}return this.group.add(r),r},u=r(0),d=r(1),f=(e,t,n)=>{e.position.copy(o.hor?B(t,o.c+n,o.e+30):B(o.c+n,t,o.e+30)),e.rotation.y=o.hor?0:Math.PI/2};f(u,o.a-10,-22);let m={def:o,panel:d,x0:o.b-t+10,travel:e/2-30,cx:s,cy:l,pos:0,wantOpen:!1,u:22,hx:()=>new p};m.place=f,this.sliders.push(m),f(d,m.x0,m.u)}}}planks(e,t,n,r){let i=r.get(`teak`),a=Math.max(6,Math.round(t/.1)),o=t/a,s=(t,n,r,i,a,o,s)=>{let l=new W(le(new c(t,n,r),t,n,r),s);l.position.set(i,a,o),l.castShadow=l.receiveShadow=!0,e.add(l)};s(t,n,.034,t/2,n/2,0,r.get(`#3a1f10`));for(let e=0;e<a;e++)s(o-.005,n,.048,(e+.5)*o,n/2,0,i);this.pull(e,t,n,r)}pull(e,t,n,r){let i=r.get(`#141416`),a=(t,n,r,a,o,s)=>{let l=new W(le(new c(t,n,r),t,n,r),i);l.position.set(a,o,s),l.castShadow=l.receiveShadow=!0,e.add(l)};for(let e of[-1,1]){a(.035,n*.6,.022,t-.11,n*.5,e*.075);for(let r of[n*.26,n*.74])a(.022,.022,.05,t-.11,r,e*.045);a(.05,.05,.012,t-.04,n*.45,e*.029)}}stepped(e,t,n,r,i){let a=.0225,o=.008,s=r.get(`mahogany`),l=r.get(`mahogany_h`),u=r.get(`milk_glass`),d=r.get(`metal`),f=(t,n,r,i,a,o,s)=>{let l=n-t,u=i-r,d=o-a,f=new W(le(new c(l,u,d),l,u,d),s);f.position.set((t+n)/2,(r+i)/2,(a+o)/2),f.castShadow=f.receiveShadow=!0,e.add(f)},p=.125,m=.15,h=.075,g=.125,_=.17,v=(t-p-m-2*h)/3;f(.002,t-.002,.002,n-.002,-.005,.005,r.get(`#2a100a`)),f(0,p,0,n,-.0225,a,s),f(t-m,t,0,n,-.0225,a,s),f(p,t-m,0,_,-.0225,a,l),f(p,t-m,n-g,n,-.0225,a,l);for(let e=0;e<3;e++){let t=p+e*(v+h),r=t+v,c=.007,d=3-e;f(t+c,r-c,.17700000000000002,n-g-d*.335-c,-.008,o,s),e&&f(t-h,t,_,n-g,-.0225,a,s);for(let d=0;d<3-e;d++){let e=n-g-d*.335,p=e-.255,m=.009,h=(e,t)=>i>0?[e,t]:[-t,-e];f(t,r,p-.08,p,-.0225,a,l),f(t+c,r-c,p+c,e-c,-.008,o,s),f(t+m,r-m,p+m,e-m,...h(.006,.011),u);for(let[n,i,a,o]of[[t,r,p,p+m],[t,r,e-m,e]])f(n,i,a,o,...h(.006,.016),l);for(let[n,i]of[[t,t+m],[r-m,r]])f(n,i,p+m,e-m,...h(.006,.016),s)}}for(let t of[.22,n*.5,n-.22]){let n=new W(new x(.009,.009,.11,12),d);n.position.set(.006,t,0),e.add(n)}this.pull(e,t,n,r)}panels(t,n,r,i,a=!1){let o=.0225,s=.011,c=i.get(`rosewood`),l=i.get(`metal`),u=[],p=[],m=(e,t=!0)=>{let n=t?u:p;for(let t of[0,1,2,0,2,3])n.push(e[t])},h=(e,t,n,r,i)=>{for(let a of[-1,1]){let s=a*o,c=[[e,n,s],[t,n,s],[t,r,s],[e,r,s]];m(a>0?c:c.reverse(),i)}},g=(e,t,n,r,i)=>{let a=(t,n)=>[[e[0]+t,e[2]+t,n],[e[1]-t,e[2]+t,n],[e[1]-t,e[3]-t,n],[e[0]+t,e[3]-t,n]];for(let e of[-1,1]){let o=a(t,e*n),s=a(r,e*i);for(let t=0;t<4;t++){let n=(t+1)%4,r=[o[t],o[n],s[n],s[t]];m(e>0?r:r.reverse())}}},_=(e,t,n)=>{for(let r of[-1,1]){let i=[[e[0]+t,e[2]+t,r*n],[e[1]-t,e[2]+t,r*n],[e[1]-t,e[3]-t,r*n],[e[0]+t,e[3]-t,r*n]];m(r>0?i:i.reverse())}},v=.115,y=.09,b=.082,S=[];if(a){let e=.105,t=.15,i=r-e-t-.19,a=(n-y)/2,o=[.385,.17,.445];h(0,v,0,r,!0),h(n-v,n,0,r,!0),h(a,a+y,t,r-e,!0),h(v,n-v,0,t,!1),h(v,n-v,r-e,r,!1);let s=t;o.forEach((e,t)=>{if(t){for(let[e,t]of[[v,a],[a+y,n-v]])h(e,t,s,s+.095,!1);s+=.095}S.push([v,a,s,s+e*i],[a+y,n-v,s,s+e*i]),s+=e*i})}else{let e=.105,t=.15,i=v+(n-2*v-y)*.38,a=(r-e-t-5*b)/6;h(0,v,0,r,!0),h(n-v,n,0,r,!0),h(i,i+y,t,r-e,!0),h(v,n-v,0,t,!1),h(v,n-v,r-e,r,!1);let o=Array.from({length:6},(e,r)=>{let o=t+r*(a+b);return r&&h(i+y,n-v,o-b,o,!1),[i+y,n-v,o,o+a]});h(v,i,o[5][2]-b,o[5][2],!1),S.push(...o,[v,i,o[5][2],r-e],[v,i,t,o[5][2]-b])}for(let e of S)g(e,0,o,.012,s),g(e,.012,s,.024,s),g(e,.024,s,.036,.016),_(e,.036,.016);for(let[e,t]of[[[0,0],[0,r]],[[n,r],[n,0]],[[0,r],[n,r]],[[n,0],[0,0]]])m([[e[0],e[1],-.0225],[e[0],e[1],o],[t[0],t[1],o],[t[0],t[1],-.0225]]);let C=(e,t)=>{let n=new E;return n.setAttribute(`position`,new f(e.flat(),3)),n.setAttribute(`uv`,new f(e.flatMap(e=>t?[e[1],e[0]+e[2]]:[e[0],e[1]+e[2]+.37]),2)),n.computeVertexNormals(),n},w=new W(Se([C(u,!0),C(p,!1)]),c);w.castShadow=w.receiveShadow=!0,t.add(w);let T=(e,n,r,i)=>{let a=new W(e,l);return a.position.set(n,r,i),a.castShadow=!0,t.add(a),a},D=new d;D.absarc(0,.085,.021,0,Math.PI,!1),D.absarc(0,-.085,.021,Math.PI,2*Math.PI,!1);let O=n-.055;for(let t of[-1,1]){T(new se(D,{depth:.004,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),O,1,t>0?.0245:-.0225-.006),T(new x(.0095,.011,.04,18),O,1.035,t*.0485).rotation.x=Math.PI/2;let n=T(new e(.0085,.105,6,14),O-.052,1.035,t*.0685);n.rotation.z=Math.PI/2,T(new x(.009,.009,.008,18),O,.955,t*.0315).rotation.x=Math.PI/2}for(let e of[.22,1,r-.22])T(new x(.008,.008,.1,12),.004,e,0)}poseLift(e){let t=e.def,n=e.W-8;[0,1].forEach(r=>{let i=e.panels[r],a=r===0?t.a-2-n*e.pos:t.b+2-e.W+n*e.pos;i.position.copy(t.hor?B(a+e.W/2,t.c,t.e+5):B(t.c,a+e.W/2,t.e+5)),i.position.y+=(t.zt-t.e-10)*V/2,i.rotation.y=t.hor?0:Math.PI/2})}pose(e){let t=e.def,n=e.theta;for(let r of e.leaves){let i=t.hor?[r.s,0]:[0,r.s],a=t.hor?[0,e.k]:[e.k,0],o=i[0]*Math.cos(n)+a[0]*Math.sin(n),s=i[1]*Math.cos(n)+a[1]*Math.sin(n);r.pivot.rotation.y=Math.atan2(s,o)}}settle(e){for(let t=0;t<80;t++)this.update(.05,e)}liftShut(e){return(this.lifts.find(t=>t.def===e)?.pos??0)<.01}update(e,t){let n=t.x/V,r=-t.z/V,i=t.y/V,a=(e,t,a,o)=>Math.abs(i-(a+1600))>1500?!1:Math.hypot(n-e,r-t)<(o?It:Ft),o=Math.min(e,.05);for(let e of this.hinged){let t=e.def,n=a(e.cx,e.cy,t.e,e.wantOpen);e.wantOpen=n;let r=n?t.open===void 0?Pt:t.open*Math.PI/180:0,i=o/4;for(let n=0;n<4;n++){let n=Lt*Lt*(r-e.theta)-2*Rt*Lt*e.omega;e.omega+=n*i,e.theta+=e.omega*i,e.theta<0&&(e.theta=0,e.omega=Math.abs(e.omega)<.3?0:-e.omega*.15);let a=t.open===void 0?1.95:t.open*Math.PI/180+.02;e.theta>a&&(e.theta=a,e.omega=0)}this.pose(e)}for(let t of this.lifts){let n=t.def,r=!this.liftsShut&&a(t.cx,t.cy,n.e,t.wantOpen);t.wantOpen=r,t.pos+=(+!!r-t.pos)*(1-Math.exp(-2.6*e)),Math.abs(t.pos-+!!r)<.002&&(t.pos=+!!r),this.poseLift(t)}for(let e of this.sliders){let t=e.def,n=a(e.cx,e.cy,t.e,e.wantOpen);e.wantOpen=n;let r=+!!n,i=1-Math.exp(-3.2*o);e.pos+=(r-e.pos)*i,e.place(e.panel,e.x0-e.travel*e.pos,e.u)}}},Bt=.095,Vt=.028;function Ht(e){let t=new I;t.name=`curtains`;let n=new G({color:z(`#7d6a3e`),roughness:.95,side:2}),r=new Map,i=e=>r.get(e)??r.set(e,new G({color:z(e),roughness:.95,side:2})).get(e),a=new Map,o=e=>a.get(e)??a.set(e,new G({color:z(e),roughness:.95,side:2,transparent:!0,opacity:.88,emissive:z(e),emissiveIntensity:.18})).get(e),s=new G({color:z(`#b98f4e`),roughness:.3,metalness:.6}),l=new G({color:z(`#3a3a3c`),roughness:.35,metalness:.6}),u=new Map,d=(e,t,n=Bt,r=Vt)=>{let i=(Math.round(e*100)*1e4+Math.round(t*100))*(n===Bt?1:-1),a=u.get(i);if(a)return a;let o=Math.max(8,Math.round(e/.012));a=new ze(e,t,o,6);let s=a.getAttribute(`position`);for(let e=0;e<s.count;e++){let i=s.getX(e),a=r*(.8+.2*(1-(s.getY(e)+t/2)/t));s.setZ(e,a*Math.sin(i/n*Math.PI*2)+r*.43*Math.sin(i/(n*2.7)*Math.PI*2+1.3))}return a.computeVertexNormals(),u.set(i,a),a},p=new G({color:z(`#efece5`),roughness:.6}),m=new G({color:z(`#f6f3ec`),roughness:1,side:2,transparent:!0,opacity:.64,depthWrite:!1,emissive:z(`#f6f3ec`),emissiveIntensity:.12}),h=new G({color:z(`#d9ccb2`),roughness:.95,side:2}),g=e=>{let n=e.zt-e.zb<700,r=n?80:150,i=n?.6:1,a=n?1:2,o=[[48,e.zt-12]],s=e.zt-12-(n?25:40);o.push([48,s]);for(let e=0;e<a;e++){for(let e of[.2,.4,.6,.8,1])o.push([48+11*Math.sin(Math.PI*e),s-r*e]);s-=r}for(let e=0;e<3;e++){let t=e*5;for(let[e,n]of[[24+t,-14],[34+t,-40],[30+t,-62],[16+t,-68],[6,-38]])o.push([48+e,s+n*i]);s-=36*i}let c=e.a+14,l=e.b-14,u=[],d=[];o.forEach(([t,n],r)=>{for(let r of[c,l]){let i=e.hor?B(r,e.c+e.inward*t,n):B(e.c+e.inward*t,r,n);u.push(i.x,i.y,i.z)}if(r){let e=r*2;d.push(e-2,e,e-1,e-1,e,e+1)}});let p=new E;p.setAttribute(`position`,new f(u,3)),p.setIndex(d),p.computeVertexNormals();let m=new W(p,h);m.castShadow=m.receiveShadow=!0,t.add(m)};for(let r of e){if(r.roman){g(r);continue}let e=r.rod===`brass`?s:l,a=r.b-r.a,u=r.wide,f=u?r.track+40:r.zt+120,h=r.short?r.zb-35:r.e+25,v=!!(r.sheer&&r.cloth),y=f-h,b=r.inward*(r.hw+(v?72:r.sheer?140:85)),S=a*.2+60,C=(e,t,n=b)=>r.hor?B(e,r.c+n,t):B(r.c+n,e,t),w=r.hor?0:Math.PI/2;if(!v)for(let e of[0,1]){let s=u?u[e]+a*.15:S,c=e===0?r.a-(u?u[0]:60)+s/2:r.b+(u?u[1]:60)-s/2,l=new W(d(s*V,y*V),r.cloth?o(r.cloth):r.drape?i(r.drape):n);l.position.copy(C(c,(f+h)/2-40)),l.rotation.y=r.hor?r.inward>0?Math.PI:0:r.inward*Math.PI/2,l.castShadow=!0,l.receiveShadow=!0,l.scale.set(1,(y-80)/y,1),t.add(l)}if(r.sheer){let n=r.inward*(r.hw+72),i=v?f-10:f-45,o=i-h;for(let[e,a]of r.door?[[r.a-60,(r.a+r.b)/2],[r.b-240,r.b+60]]:[[r.a-60,r.b+60]]){let r=new W(d((a-e)*V,o*V,.07,.013),m);r.position.copy(C((e+a)/2,(i+h)/2,n)),r.rotation.y=w,r.receiveShadow=!0,t.add(r)}let s=v?null:new W(new x(.007,.007,(a+200)*V,8),e);s&&(s.rotation.set(0,w,Math.PI/2,`YXZ`),s.position.copy(C((r.a+r.b)/2,i,n)),t.add(s))}if(u){let e=new W(new c((a+u[0]+u[1])*V,.016,.13),p);e.position.copy(C((r.a-u[0]+r.b+u[1])/2,r.track-4,r.inward*(r.hw+108))),e.rotation.y=w,t.add(e);continue}let T=(a+520)*V,E=new W(new x(.012,.012,T,10),e);E.rotation.z=Math.PI/2,E.position.copy(C((r.a+r.b)/2,f));let D=new I;D.position.copy(E.position),D.rotation.y=w,E.position.set(0,0,0),D.add(E);for(let t of[-1,1]){let n=new W(new _(.024,10,8),e);n.position.set(t*T/2,0,0),D.add(n)}t.add(D)}return t}var Ut=class e extends W{constructor(){let t=e.SkyShader,n=new k({name:t.name,uniforms:r.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new c(1,1,1),n),this.isSky=!0}};Ut.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new p},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Wt=class{scene;renderer;sky=new Ut;sun=new m(16777215,3);moon=new m(9414360,0);hemi=new ce(12374766,7039576,.25);stars;pmrem;envRT=null;day=1;center=new p(4.4,3,-4.2);constructor(e,t){this.scene=e,this.renderer=t,this.sky.scale.setScalar(45e4),e.add(this.sky);let n=this.sky.material.uniforms;n.turbidity.value=4,n.rayleigh.value=1.6,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.8,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.radius=3;let r=this.sun.shadow.camera;r.left=-24,r.right=24,r.top=24,r.bottom=-24,r.near=1,r.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.sun.target.position.copy(this.center),e.add(this.sun,this.sun.target,this.moon,this.moon.target,this.hemi),this.moon.target.position.copy(this.center);let i=1800,s=new Float32Array(i*3);for(let e=0;e<i;e++){let t=new p().randomDirection();t.y=Math.abs(t.y)*.95+.05,t.normalize().multiplyScalar(900),s.set([t.x,t.y,t.z],e*3)}let c=new E;c.setAttribute(`position`,new o(s,3)),this.stars=new j(c,new a({color:16777215,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),e.add(this.stars),this.pmrem=new ne(t)}set(e,t=!0){let n=(e-6)/12,r=Math.sin(Math.PI*n),i=Math.max(-.2,Math.min(1.25,r*1.25)),a=Math.PI*n,o=new p(Math.cos(a)*Math.cos(i),Math.sin(i),.42*Math.cos(i)).normalize();this.day=je.smoothstep((r+.02)/.27,0,1),this.sky.material.uniforms.sunPosition.value.copy(o),this.sun.position.copy(this.center).addScaledVector(o,70);let s=Math.max(0,Math.min(1,r/.12)),c=Math.max(0,1-o.y*2.2);this.sun.intensity=2.6*Math.min(1,o.y*3.5+.15)*s,this.sun.color.setRGB(1,.94-.25*c,.84-.45*c),this.sun.visible=this.sun.intensity>.01,this.moon.position.copy(this.center).add(new p(-30,50,20)),this.moon.intensity=.22*(1-this.day),this.hemi.intensity=.02+.03*this.day,this.stars.material.opacity=Math.max(0,1-this.day*1.6),this.scene.environmentIntensity=.03+.06*this.day,this.renderer.shadowMap.needsUpdate=!0,t&&this.updateEnv()}updateEnv(){let e=new T;this.scene.remove(this.sky),e.add(this.sky),this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(e,.04),this.scene.add(this.sky),this.scene.environment=this.envRT.texture}},Gt={POSITION:[`byte`,`byte normalized`,`unsigned byte`,`unsigned byte normalized`,`short`,`short normalized`,`unsigned short`,`unsigned short normalized`],NORMAL:[`byte normalized`,`short normalized`],TANGENT:[`byte normalized`,`short normalized`],TEXCOORD:[`byte`,`byte normalized`,`unsigned byte`,`short`,`short normalized`,`unsigned short`]},Kt=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new fn(e)}),this.register(function(e){return new pn(e)}),this.register(function(e){return new _n(e)}),this.register(function(e){return new vn(e)}),this.register(function(e){return new yn(e)}),this.register(function(e){return new bn(e)}),this.register(function(e){return new mn(e)}),this.register(function(e){return new hn(e)}),this.register(function(e){return new gn(e)}),this.register(function(e){return new xn(e)}),this.register(function(e){return new Sn(e)}),this.register(function(e){return new Cn(e)}),this.register(function(e){return new wn(e)}),this.register(function(e){return new Tn(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let i=new dn,a=[];for(let e=0,t=this.pluginCallbacks.length;e<t;e++)a.push(this.pluginCallbacks[e](i));i.setPlugins(a),i.setTextureUtils(this.textureUtils),i.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,r,i,t)})}},Y={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},qt=`KHR_mesh_quantization`,X={};X[H]=Y.NEAREST,X[ue]=Y.NEAREST_MIPMAP_NEAREST,X[_e]=Y.NEAREST_MIPMAP_LINEAR,X[ye]=Y.LINEAR,X[Oe]=Y.LINEAR_MIPMAP_NEAREST,X[de]=Y.LINEAR_MIPMAP_LINEAR,X[be]=Y.CLAMP_TO_EDGE,X[t]=Y.REPEAT,X[we]=Y.MIRRORED_REPEAT;var Jt={scale:`scale`,position:`translation`,quaternion:`rotation`,morphTargetInfluences:`weights`},Yt=new C,Xt=12,Zt=1179937895,Qt=2,$t=8,en=1313821514,tn=5130562;function nn(e,t){return e.length===t.length&&e.every(function(e,n){return e===t[n]})}function rn(e){return new TextEncoder().encode(e).buffer}function an(e){return nn(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function on(e,t,n){let r={min:Array(e.itemSize).fill(1/0),max:Array(e.itemSize).fill(-1/0)};for(let i=t;i<t+n;i++)for(let t=0;t<e.itemSize;t++){let n;e.itemSize>4?n=e.array[i*e.itemSize+t]:(t===0?n=e.getX(i):t===1?n=e.getY(i):t===2?n=e.getZ(i):t===3&&(n=e.getW(i)),e.normalized===!0&&(n=je.normalize(n,e.array))),r.min[t]=Math.min(r.min[t],n),r.max[t]=Math.max(r.max[t],n)}return r}function sn(e){return Math.ceil(e/4)*4}function cn(e,t=0){let n=sn(e.byteLength);if(n!==e.byteLength){let r=new Uint8Array(n);if(r.set(new Uint8Array(e)),t!==0)for(let i=e.byteLength;i<n;i++)r[i]=t;return r.buffer}return e}function ln(){return typeof document>`u`&&typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):document.createElement(`canvas`)}function un(e,t){if(typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas){let n;return t===`image/jpeg`?n=.92:t===`image/webp`&&(n=.8),e.convertToBlob({type:t,quality:n})}return new Promise(n=>e.toBlob(n,t))}var dn=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:`2.0`,generator:`THREE.GLTFExporter r187`}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,i=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,s=r.extensionsRequired,c=new Blob(i,{type:`application/octet-stream`}),l=Object.keys(o),u=Object.keys(s);if(l.length>0&&(a.extensionsUsed=l),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let e=new FileReader;e.readAsArrayBuffer(c),e.onloadend=function(){let n=cn(e.result),r=new DataView(new ArrayBuffer($t));r.setUint32(0,n.byteLength,!0),r.setUint32(4,tn,!0);let i=cn(rn(JSON.stringify(a)),32),o=new DataView(new ArrayBuffer($t));o.setUint32(0,i.byteLength,!0),o.setUint32(4,en,!0);let s=new ArrayBuffer(Xt),c=new DataView(s);c.setUint32(0,Zt,!0),c.setUint32(4,Qt,!0);let l=Xt+o.byteLength+i.byteLength+r.byteLength+n.byteLength;c.setUint32(8,l,!0);let u=new Blob([s,o,i,r,n],{type:`application/octet-stream`}),d=new FileReader;d.readAsArrayBuffer(u),d.onloadend=function(){t(d.result)}}}else if(a.buffers&&a.buffers.length>0){let e=new FileReader;e.readAsDataURL(c),e.onloadend=function(){let n=e.result;a.buffers[0].uri=n,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let i=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&i.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let e in i.gltfExtensions)t.extensions[e]=i.gltfExtensions[e],r[e]=!0;delete i.gltfExtensions}Object.keys(i).length>0&&(t.extras=i)}catch(t){console.warn(`THREE.GLTFExporter: userData of '`+e.name+`' won't be serialized because of JSON.stringify error - `+t.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let t=new Map;t.set(!0,this.uid++),t.set(!1,this.uid++),this.uids.set(e,t)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new p;for(let n=0,r=e.count;n<r;n++)if(Math.abs(t.fromBufferAttribute(e,n).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new p;for(let e=0,t=n.count;e<t;e++)r.fromBufferAttribute(n,e),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(e,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(e){return e.colorSpace===`srgb`?function(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}:function(e){return e}}e instanceof O&&(e=await this.decompressTextureAsync(e)),t instanceof O&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,i=t?t.image:null,a=Math.max(r?r.width:0,i?i.width:0),o=Math.max(r?r.height:0,i?i.height:0),s=ln();s.width=a,s.height=o;let c=s.getContext(`2d`,{willReadFrequently:!0});c.fillStyle=`#00ffff`,c.fillRect(0,0,a,o);let l=c.getImageData(0,0,a,o);if(r){c.drawImage(r,0,0,a,o);let t=n(e),i=c.getImageData(0,0,a,o).data;for(let e=2;e<i.length;e+=4)l.data[e]=t(i[e]/256)*256}if(i){c.drawImage(i,0,0,a,o);let e=n(t),r=c.getImageData(0,0,a,o).data;for(let t=1;t<r.length;t+=4)l.data[t]=e(r[t]/256)*256}c.putImageData(l,0,0);let u=(e||t).clone();return u.source=new S(s),u.colorSpace=``,u.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn(`THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match.`),console.warn(`THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures.`),u}async buildNormalMapTextureAsync(e,t,n){e instanceof O&&(e=await this.decompressTextureAsync(e));let r=e.image,i=ln();i.width=r.width,i.height=r.height;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(r,0,0,i.width,i.height);let o=a.getImageData(0,0,i.width,i.height),s=o.data;for(let e=0;e<s.length;e+=4)t&&(s[e+0]=255-s[e+0]),n&&(s[e+1]=255-s[e+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new S(i),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw Error(`THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.`);return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||=[{byteLength:0}],n.push(e),0}processBufferView(e,t,n,r,i){let a=this.json;a.bufferViews||=[];let o;switch(t){case Y.BYTE:case Y.UNSIGNED_BYTE:o=1;break;case Y.SHORT:case Y.UNSIGNED_SHORT:o=2;break;default:o=4}let s=e.itemSize*o;i===Y.ARRAY_BUFFER&&(s=Math.ceil(s/4)*4);let c=sn(r*s),l=new DataView(new ArrayBuffer(c)),u=0;for(let i=n;i<n+r;i++){for(let n=0;n<e.itemSize;n++){let r;e.itemSize>4?r=e.array[i*e.itemSize+n]:(n===0?r=e.getX(i):n===1?r=e.getY(i):n===2?r=e.getZ(i):n===3&&(r=e.getW(i)),e.normalized===!0&&(r=je.normalize(r,e.array))),t===Y.FLOAT?l.setFloat32(u,r,!0):t===Y.INT?l.setInt32(u,r,!0):t===Y.UNSIGNED_INT?l.setUint32(u,r,!0):t===Y.SHORT?l.setInt16(u,r,!0):t===Y.UNSIGNED_SHORT?l.setUint16(u,r,!0):t===Y.BYTE?l.setInt8(u,r):t===Y.UNSIGNED_BYTE&&l.setUint8(u,r),u+=o}u%s!==0&&(u+=s-u%s)}let d={buffer:this.processBuffer(l.buffer),byteOffset:this.byteOffset,byteLength:c};return i!==void 0&&(d.target=i),i===Y.ARRAY_BUFFER&&(d.byteStride=s),this.byteOffset+=c,a.bufferViews.push(d),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||=[],new Promise(function(r){let i=new FileReader;i.readAsArrayBuffer(e),i.onloadend=function(){let e=cn(i.result),a={buffer:t.processBuffer(e),byteOffset:t.byteOffset,byteLength:e.byteLength};t.byteOffset+=e.byteLength,r(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,r){let i=this.json,a={1:`SCALAR`,2:`VEC2`,3:`VEC3`,4:`VEC4`,9:`MAT3`,16:`MAT4`},o;if(e.array.constructor===Float32Array)o=Y.FLOAT;else if(e.array.constructor===Int32Array)o=Y.INT;else if(e.array.constructor===Uint32Array)o=Y.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=Y.SHORT;else if(e.array.constructor===Uint16Array)o=Y.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=Y.BYTE;else if(e.array.constructor===Uint8Array)o=Y.UNSIGNED_BYTE;else throw Error(`THREE.GLTFExporter: Unsupported bufferAttribute component type: `+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let s=on(e,n,r),c;t!==void 0&&(c=e===t.index?Y.ELEMENT_ARRAY_BUFFER:Y.ARRAY_BUFFER);let l=this.processBufferView(e,o,n,r,c),u={bufferView:l.id,byteOffset:l.byteOffset,componentType:o,count:r,max:s.max,min:s.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),i.accessors||=[],i.accessors.push(u)-1}processImage(e,t,n,r=`image/png`){if(e!==null){let i=this,a=i.cache,o=i.json,s=i.options,c=i.pending;a.images.has(e)||a.images.set(e,{});let l=a.images.get(e),u=r+`:flipY/`+n.toString();if(l[u]!==void 0)return l[u];o.images||=[];let d={mimeType:r},f=ln();f.width=Math.min(e.width,s.maxTextureSize),f.height=Math.min(e.height,s.maxTextureSize);let p=f.getContext(`2d`,{willReadFrequently:!0});if(n===!0&&(p.translate(0,f.height),p.scale(1,-1)),e.data!==void 0){t!==1023&&console.error(`GLTFExporter: Only RGBAFormat is supported.`,t),(e.width>s.maxTextureSize||e.height>s.maxTextureSize)&&console.warn(`GLTFExporter: Image size is bigger than maxTextureSize`,e);let n=new Uint8ClampedArray(e.height*e.width*4);for(let t=0;t<n.length;t+=4)n[t+0]=e.data[t+0],n[t+1]=e.data[t+1],n[t+2]=e.data[t+2],n[t+3]=e.data[t+3];p.putImageData(new ImageData(n,e.width,e.height),0,0)}else if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas)p.drawImage(e,0,0,f.width,f.height);else throw Error(`THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.`);s.binary===!0?c.push(un(f,r).then(e=>i.processBufferViewImage(e)).then(e=>{d.bufferView=e})):d.uri=A.getDataURL(f,r);let m=o.images.push(d)-1;return l[u]=m,m}throw Error(`THREE.GLTFExporter: No valid image data found. Unable to process texture.`)}processSampler(e){let t=this.json;t.samplers||=[];let n={magFilter:X[e.magFilter],minFilter:X[e.minFilter],wrapS:X[e.wrapS],wrapT:X[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let t=this.options,n=this.cache,r=this.json;if(n.textures.has(e))return n.textures.get(e);r.textures||=[],e instanceof O&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let i=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,i),o={sampler:this.processSampler(e)};i===`image/webp`?(o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):o.source=a,e.name&&(o.name=e.name),await this._invokeAllAsync(async function(t){t.writeTexture&&await t.writeTexture(e,o)});let s=r.textures.push(o)-1;return n.textures.set(e,s),s}async processMaterialAsync(e,t){let n=this.cache,r=this.json,i=t!==void 0&&t.hasAttribute(`tangent`),a=e.normalMap?e.uuid+`:`+i:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn(`GLTFExporter: THREE.ShaderMaterial not supported.`),null;r.materials||=[];let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn(`GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.`);let s=e.color.toArray().concat([e.opacity]);if(nn(s,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let t=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),n={index:await this.processTextureAsync(t),texCoord:t.channel};this.applyTextureTransform(n,t),o.pbrMetallicRoughness.metallicRoughnessTexture=n}if(e.map){let t={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(t,e.map),o.pbrMetallicRoughness.baseColorTexture=t}if(e.emissive){let t=e.emissive;if(Math.max(t.r,t.g,t.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let t={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(t,e.emissiveMap),o.emissiveTexture=t}}if(e.normalMap){let t=e.normalScale,r=t.x<0,a=i?t.y<0:t.y>0,s=e.normalMap;if(r||a){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let t=n.normalMaps.get(e.normalMap),i=`${r}:${a}`;t[i]===void 0&&(t[i]=await this.buildNormalMapTextureAsync(e.normalMap,r,a)),s=t[i]}let c={index:await this.processTextureAsync(s),texCoord:e.normalMap.channel};Math.abs(t.x)!==1&&(c.scale=Math.abs(t.x)),this.applyTextureTransform(c,e.normalMap),o.normalTexture=c}if(e.aoMap){let t={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(t.strength=e.aoMapIntensity),this.applyTextureTransform(t,e.aoMap),o.occlusionTexture=t}e.transparent?o.alphaMode=`BLEND`:e.alphaTest>0&&(o.alphaMode=`MASK`,o.alphaCutoff=e.alphaTest),e.side===2&&(o.doubleSided=!0),e.name!==``&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(t){t.writeMaterialAsync&&await t.writeMaterialAsync(e,o)});let c=r.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let t=0,n=e.material.length;t<n;t++)r.push(e.material[t].uuid);else r.push(e.material.uuid);let i=r.join(`:`);if(t.meshes.has(i))return t.meshes.get(i);let a=e.geometry,o;o=e.isLineSegments?Y.LINES:e.isLineLoop?Y.LINE_LOOP:e.isLine?Y.LINE_STRIP:e.isPoints?Y.POINTS:e.material.wireframe?Y.LINES:Y.TRIANGLES;let s={},c={},l=[],u=[],d={uv:`TEXCOORD_0`,uv1:`TEXCOORD_1`,uv2:`TEXCOORD_2`,uv3:`TEXCOORD_3`,color:`COLOR_0`,skinWeight:`WEIGHTS_0`,skinIndex:`JOINTS_0`},f=a.getAttribute(`normal`);f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn(`THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one.`),a.setAttribute(`normal`,this.createNormalizedNormalAttribute(f)));let p=null;for(let e in a.attributes){if(e.slice(0,5)===`morph`)continue;let n=a.attributes[e];if(e=d[e]||e.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(e)&&!e.startsWith(`_`)&&(e=`_`+e),t.attributes.has(this.getUID(n))){c[e]=t.attributes.get(this.getUID(n));continue}p=null;let r=n.array;e===`JOINTS_0`&&!(r instanceof Uint16Array)&&!(r instanceof Uint8Array)?(console.warn(`GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.`),p=Kt.Utils.toTypedBufferAttribute(n,Uint16Array)):(r instanceof Uint32Array||r instanceof Int32Array)&&!e.startsWith(`_`)&&(console.warn(`GLTFExporter: Attribute "${e}" converted to type FLOAT.`),p=Kt.Utils.toTypedBufferAttribute(n,Float32Array));let i=this.processAccessor(p||n,a);i!==null&&(e.startsWith(`_`)||this.detectMeshQuantization(e,n),c[e]=i,t.attributes.set(this.getUID(n),i))}if(f!==void 0&&a.setAttribute(`normal`,f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let n=[],r=[],i={};if(e.morphTargetDictionary!==void 0)for(let t in e.morphTargetDictionary)i[e.morphTargetDictionary[t]]=t;for(let o=0;o<e.morphTargetInfluences.length;++o){let s={},c=!1;for(let e in a.morphAttributes){if(e!==`position`&&e!==`normal`){c||=(console.warn(`GLTFExporter: Only POSITION and NORMAL morph are supported.`),!0);continue}let n=a.morphAttributes[e][o],r=e.toUpperCase(),i=a.attributes[e];if(t.attributes.has(this.getUID(n,!0))){s[r]=t.attributes.get(this.getUID(n,!0));continue}let l=n.clone();if(!a.morphTargetsRelative)for(let e=0,t=n.count;e<t;e++)for(let t=0;t<n.itemSize;t++)t===0&&l.setX(e,n.getX(e)-i.getX(e)),t===1&&l.setY(e,n.getY(e)-i.getY(e)),t===2&&l.setZ(e,n.getZ(e)-i.getZ(e)),t===3&&l.setW(e,n.getW(e)-i.getW(e));s[r]=this.processAccessor(l,a),t.attributes.set(this.getUID(i,!0),s[r])}u.push(s),n.push(e.morphTargetInfluences[o]),e.morphTargetDictionary!==void 0&&r.push(i[o])}s.weights=n,r.length>0&&(s.extras={},s.extras.targetNames=r)}let m=Array.isArray(e.material);if(m&&a.groups.length===0)return null;let h=!1;if(m&&a.index===null){let e=[];for(let t=0,n=a.attributes.position.count;t<n;t++)e[t]=t;a.setIndex(e),h=!0}let g=m?e.material:[e.material],_=m?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let e=0,n=_.length;e<n;e++){let n={mode:o,attributes:c};if(this.serializeUserData(a,n),u.length>0&&(n.targets=u),a.index!==null){let r=this.getUID(a.index);(_[e].start!==void 0||_[e].count!==void 0)&&(r+=`:`+_[e].start+`:`+_[e].count),t.attributes.has(r)?n.indices=t.attributes.get(r):(n.indices=this.processAccessor(a.index,a,_[e].start,_[e].count),t.attributes.set(r,n.indices)),n.indices===null&&delete n.indices}let r=await this.processMaterialAsync(g[_[e].materialIndex],a);r!==null&&(n.material=r),l.push(n)}h===!0&&a.setIndex(null),s.primitives=l,n.meshes||=[],await this._invokeAllAsync(function(t){t.writeMesh&&t.writeMesh(e,s)});let v=n.meshes.push(s)-1;return t.meshes.set(i,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[qt])return;let n;switch(t.array.constructor){case Int8Array:n=`byte`;break;case Uint8Array:n=`unsigned byte`;break;case Int16Array:n=`short`;break;case Uint16Array:n=`unsigned short`;break;default:return}t.normalized&&(n+=` normalized`);let r=e.split(`_`,1)[0];Gt[r]&&Gt[r].includes(n)&&(this.extensionsUsed[qt]=!0,this.extensionsRequired[qt]=!0)}processCamera(e){let t=this.json;t.cameras||=[];let n=e.isOrthographicCamera,r={type:n?`orthographic`:`perspective`};return n?r.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:je.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==``&&(r.name=e.type),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||=[],e=Kt.Utils.mergeMorphTargetTracks(e.clone(),t);let i=e.tracks,a=[],s=[];for(let e=0;e<i.length;++e){let n=i[e],c=Le.parseTrackName(n.name),l=Le.findNode(t,c.nodeName),u=Jt[c.propertyName];if(c.objectName===`bones`&&(l=l.isSkinnedMesh===!0?l.skeleton.getBoneByName(c.objectIndex):void 0),!l||!u){console.warn(`THREE.GLTFExporter: Could not export animation track "%s".`,n.name);continue}let d=n.values.length/n.times.length;u===Jt.morphTargetInfluences&&(d/=l.morphTargetInfluences.length);let f;n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(f=`CUBICSPLINE`,d/=3):f=n.getInterpolation()===2300?`STEP`:`LINEAR`,s.push({input:this.processAccessor(new o(n.times,1)),output:this.processAccessor(new o(n.values,d)),interpolation:f}),a.push({sampler:s.length-1,target:{node:r.get(l),path:u}})}let c={name:e.name||`clip_`+n.animations.length,samplers:s,channels:a};return this.serializeUserData(e,c),n.animations.push(c),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],i=e.skeleton;if(i===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let s=[],c=new Float32Array(i.bones.length*16),l=new R;for(let t=0;t<i.bones.length;++t)s.push(n.get(i.bones[t])),l.copy(i.boneInverses[t]),l.multiply(e.bindMatrix).toArray(c,t*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new o(c,16)),joints:s,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||=[],e.pivot!==null)return await this._processNodeWithPivotAsync(e);let i={};if(n.trs){let t=e.quaternion.toArray(),n=e.position.toArray(),r=e.scale.toArray();nn(t,[0,0,0,1])||(i.rotation=t),nn(n,[0,0,0])||(i.translation=n),nn(r,[1,1,1])||(i.scale=r)}else e.matrixAutoUpdate&&e.updateMatrix(),an(e.matrix)===!1&&(i.matrix=e.matrix.elements);if(e.name!==``&&(i.name=String(e.name)),this.serializeUserData(e,i),e.isMesh||e.isLine||e.isPoints){let t=await this.processMeshAsync(e);t!==null&&(i.mesh=t)}else e.isCamera&&(i.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(i)-1;if(r.set(e,a),e.children.length>0){let t=[];for(let r=0,i=e.children.length;r<i;r++){let i=e.children[r];if(i.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(i);e!==null&&t.push(e)}}t.length>0&&(i.children=t)}return await this._invokeAllAsync(function(t){t.writeNode&&t.writeNode(e,i)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,i=e.pivot,a={},o=e.quaternion.toArray(),s=[e.position.x+i.x,e.position.y+i.y,e.position.z+i.z],c=e.scale.toArray();nn(o,[0,0,0,1])||(a.rotation=o),nn(s,[0,0,0])||(a.translation=s),nn(c,[1,1,1])||(a.scale=c),a.extras={pivot:i.toArray()},e.name!==``&&(a.name=String(e.name)),this.serializeUserData(e,a);let l=t.nodes.push(a)-1;r.set(e,l);let u={},d=[-i.x,-i.y,-i.z];if(nn(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let t=await this.processMeshAsync(e);t!==null&&(u.mesh=t)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let f=[t.nodes.push(u)-1];if(e.children.length>0){let t=[];for(let r=0,i=e.children.length;r<i;r++){let i=e.children[r];if(i.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(i);e!==null&&t.push(e)}}t.length>0&&(u.children=t)}return a.children=f,await this._invokeAllAsync(function(t){t.writeNode&&t.writeNode(e,a)}),l}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==``&&(r.name=e.name),t.scenes.push(r);let i=[];for(let t=0,r=e.children.length;t<r;t++){let r=e.children[t];if(r.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(r);e!==null&&i.push(e)}}i.length>0&&(r.nodes=i),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new T;t.name=`AuxScene`;for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(t){t.beforeParse&&t.beforeParse(e)});let n=[];for(let t=0;t<e.length;t++)e[t]instanceof T?await this.processSceneAsync(e[t]):n.push(e[t]);n.length>0&&await this.processObjectsAsync(n);for(let e=0;e<this.skins.length;++e)this.processSkin(this.skins[e]);if(e.length===1)for(let n=0;n<t.animations.length;++n)this.processAnimation(t.animations[n],e[0]);else for(let n=0;n<e.length;n++){let r=t.animations[n]||[];for(let t=0;t<r.length;++t)this.processAnimation(r[t],e[n])}await this._invokeAllAsync(function(t){t.afterParse&&t.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},fn=class{constructor(e){this.writer=e,this.name=`KHR_lights_punctual`}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn(`THREE.GLTFExporter: Only directional, point, and spot lights are supported.`,e);return}let n=this.writer,r=n.json,i=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type=`directional`:e.isPointLight?(a.type=`point`,e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type=`spot`,e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn(`THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2.`),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn(`THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1.`),i[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},i[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},pn=class{constructor(e){this.writer=e,this.name=`KHR_materials_unlit`}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let n=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},n[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},mn=class{constructor(e){this.writer=e,this.name=`KHR_materials_clearcoat`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.clearcoatFactor=e.clearcoat,e.clearcoatMap){let t={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(t,e.clearcoatMap),i.clearcoatTexture=t}if(i.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let t={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(t,e.clearcoatRoughnessMap),i.clearcoatRoughnessTexture=t}if(e.clearcoatNormalMap){let t={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(t.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(t,e.clearcoatNormalMap),i.clearcoatNormalTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},hn=class{constructor(e){this.writer=e,this.name=`KHR_materials_dispersion`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let n=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},gn=class{constructor(e){this.writer=e,this.name=`KHR_materials_iridescence`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.iridescenceFactor=e.iridescence,e.iridescenceMap){let t={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(t,e.iridescenceMap),i.iridescenceTexture=t}if(i.iridescenceIor=e.iridescenceIOR,i.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,i.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let t={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(t,e.iridescenceThicknessMap),i.iridescenceThicknessTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},_n=class{constructor(e){this.writer=e,this.name=`KHR_materials_transmission`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.transmissionFactor=e.transmission,e.transmissionMap){let t={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(t,e.transmissionMap),i.transmissionTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},vn=class{constructor(e){this.writer=e,this.name=`KHR_materials_volume`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.thicknessFactor=e.thickness,e.thicknessMap){let t={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(t,e.thicknessMap),i.thicknessTexture=t}e.attenuationDistance!==1/0&&(i.attenuationDistance=e.attenuationDistance),i.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},yn=class{constructor(e){this.writer=e,this.name=`KHR_materials_ior`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let n=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},bn=class{constructor(e){this.writer=e,this.name=`KHR_materials_specular`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Yt)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.specularIntensityMap){let t={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(t,e.specularIntensityMap),i.specularTexture=t}if(e.specularColorMap){let t={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(t,e.specularColorMap),i.specularColorTexture=t}i.specularFactor=e.specularIntensity,i.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},xn=class{constructor(e){this.writer=e,this.name=`KHR_materials_sheen`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.sheenRoughnessMap){let t={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(t,e.sheenRoughnessMap),i.sheenRoughnessTexture=t}if(e.sheenColorMap){let t={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(t,e.sheenColorMap),i.sheenColorTexture=t}i.sheenRoughnessFactor=e.sheenRoughness,i.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Sn=class{constructor(e){this.writer=e,this.name=`KHR_materials_anisotropy`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.anisotropyMap){let t={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(t,e.anisotropyMap),i.anisotropyTexture=t}i.anisotropyStrength=e.anisotropy,i.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Cn=class{constructor(e){this.writer=e,this.name=`KHR_materials_emissive_strength`}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let n=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},wn=class{constructor(e){this.writer=e,this.name=`EXT_materials_bump`}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.bumpMap){let t={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(t,e.bumpMap),i.bumpTexture=t}i.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Tn=class{constructor(e){this.writer=e,this.name=`EXT_mesh_gpu_instancing`}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,i=new Float32Array(r.count*3),a=new Float32Array(r.count*4),s=new Float32Array(r.count*3),c=new R,u=new p,d=new l,f=new p;for(let e=0;e<r.count;e++)r.getMatrixAt(e,c),c.decompose(u,d,f),u.toArray(i,e*3),d.toArray(a,e*4),f.toArray(s,e*3);let m={TRANSLATION:n.processAccessor(new o(i,3)),ROTATION:n.processAccessor(new o(a,4)),SCALE:n.processAccessor(new o(s,3))};r.instanceColor&&(m._COLOR_0=n.processAccessor(r.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:m},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Kt.Utils={insertKeyframe:function(e,t){let n=.001,r=e.getValueSize(),i=new e.TimeBufferType(e.times.length+1),a=new e.ValueBufferType(e.values.length+r),o=e.createInterpolant(new e.ValueBufferType(r)),s;if(e.times.length===0){i[0]=t;for(let e=0;e<r;e++)a[e]=0;s=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<n)return 0;i[0]=t,i.set(e.times,1),a.set(o.evaluate(t),0),a.set(e.values,r),s=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<n)return e.times.length-1;i[i.length-1]=t,i.set(e.times,0),a.set(e.values,0),a.set(o.evaluate(t),e.values.length),s=i.length-1}else for(let c=0;c<e.times.length;c++){if(Math.abs(e.times[c]-t)<n)return c;if(e.times[c]<t&&e.times[c+1]>t){i.set(e.times.slice(0,c+1),0),i[c+1]=t,i.set(e.times.slice(c+1),c+2),a.set(e.values.slice(0,(c+1)*r),0),a.set(o.evaluate(t),(c+1)*r),a.set(e.values.slice((c+1)*r),(c+2)*r),s=c+1;break}}return e.times=i,e.values=a,s},mergeMorphTargetTracks:function(e,t){let n=[],r={},i=e.tracks;for(let e=0;e<i.length;++e){let a=i[e],o=Le.parseTrackName(a.name),s=Le.findNode(t,o.nodeName);if(o.propertyName!==`morphTargetInfluences`||o.propertyIndex===void 0){n.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw Error(`THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.`);console.warn(`THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead.`),a=a.clone(),a.setInterpolation(he)}let c=s.morphTargetInfluences.length,l=s.morphTargetDictionary[o.propertyIndex];if(l===void 0)throw Error(`THREE.GLTFExporter: Morph target name not found: `+o.propertyIndex);let u;if(r[s.uuid]===void 0){u=a.clone();let e=new u.ValueBufferType(c*u.times.length);for(let t=0;t<u.times.length;t++)e[t*c+l]=u.values[t];u.name=(o.nodeName||``)+`.morphTargetInfluences`,u.values=e,r[s.uuid]=u,n.push(u);continue}let d=a.createInterpolant(new a.ValueBufferType(1));u=r[s.uuid];for(let e=0;e<u.times.length;e++)u.values[e*c+l]=d.evaluate(u.times[e]);for(let e=0;e<a.times.length;e++){let t=this.insertKeyframe(u,a.times[e]);u.values[t*c+l]=a.values[e]}}return e.tracks=n,e},toTypedBufferAttribute:function(e,t){let n=new o(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return n.array.set(e.array),n;for(let t=0,r=e.count;t<r;t++)for(let r=0;r<e.itemSize;r++)n.setComponent(t,r,e.getComponent(t,r));return n}};var Z=e=>document.getElementById(e),En=e=>[+e.x.toFixed(4),+e.y.toFixed(4),+e.z.toFixed(4)];function Dn(e){let t=Z(`photoDlg`),n=Z(`photoStatus`),r=Z(`photoBar`),i=Z(`photoImg`),a=Z(`photoDl`),o=Z(`photoGo`);Z(`photoBtn`).onclick=()=>{t.classList.add(`open`)},Z(`photoClose`).onclick=()=>{t.classList.remove(`open`)};let s=Z(`photoExp`),c=Z(`photoLights`);s.oninput=()=>{Z(`photoExpV`).textContent=s.value},c.oninput=()=>{Z(`photoLightsV`).textContent=parseFloat(c.value).toFixed(1)+`×`};let l=!1;o.onclick=async()=>{if(!l){l=!0,o.disabled=!0,i.style.display=`none`,a.style.display=`none`,r.style.width=`2%`;try{let t=e();n.textContent=`Exporting the scene…`;let o=await new Promise((e,n)=>new Kt().parse(t.group,t=>e(t),n,{binary:!0,onlyVisible:!0,maxTextureSize:2048}));n.textContent=`Uploading ${(o.byteLength/1e6).toFixed(1)} MB…`;let[s,c]=Z(`photoRes`).value.split(`x`).map(Number),l={camera:{eye:En(t.eye),target:En(t.target),fov:t.fov},sun:{dir:En(t.sunDir),day:t.day},hour:t.hour,lights:t.lights,width:s,height:c,samples:parseInt(Z(`photoSamples`).value),exposure:parseFloat(Z(`photoExp`).value),light_scale:parseFloat(Z(`photoLights`).value),fixtures:t.fixtures.map(e=>({a:En(e.a),b:En(e.b),dir:En(e.dir),I:e.I,rad:e.rad,col:[e.col.r,e.col.g,e.col.b],ext:e.ext}))},u=new FormData;u.append(`params`,JSON.stringify(l)),u.append(`scene`,new Blob([o],{type:`model/gltf-binary`}),`scene.glb`);let d=await fetch(`/api/render`,{method:`POST`,body:u}),f=await d.json();if(!d.ok)throw Error(f.error??d.statusText);n.textContent=`Blender is rendering…`,await new Promise((e,t)=>{let o=new EventSource(`/api/jobs/${f.job}/events`);o.addEventListener(`progress`,e=>{let t=JSON.parse(e.data).data;n.textContent=t.step,t.pct&&(r.style.width=t.pct+`%`)}),o.addEventListener(`log`,e=>{let t=JSON.parse(e.data).data;/GPU|CPU only|lights:/.test(t)&&(n.textContent=t.replace(`[blender] `,``).replace(`[render] `,``))}),o.addEventListener(`end`,r=>{o.close();let s=JSON.parse(r.data).data;s.status===`done`?(i.src=s.result.url+`?t=`+Date.now(),i.style.display=`block`,a.href=i.src,a.style.display=`inline-block`,n.textContent=`Done`,e()):t(Error(s.error??`render failed`))}),o.onerror=()=>{o.close(),t(Error(`lost the job stream`))}})}catch(e){n.textContent=`Failed: `+e.message}l=!1,o.disabled=!1}}}var On=`./photos/`,kn=(e,t,n,r=``)=>{let i=document.createElement(e);return i.id=t,i.textContent=r,n.appendChild(i),i},An=class{sets={};list=[];i=0;key=``;label=``;card;thumb;count;view;img;title;strip;from=null;constructor(e){this.card=kn(`button`,`rpCard`,e),this.card.type=`button`,this.thumb=kn(`img`,`rpThumb`,this.card),this.thumb.alt=``,this.count=kn(`span`,`rpCount`,this.card),this.card.onclick=()=>this.open();let t=this.view=kn(`div`,`rpView`,document.body);t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-label`,`Room photos`);let n=kn(`div`,`rpHead`,t);this.title=kn(`div`,`rpTitle`,n),this.title.setAttribute(`aria-live`,`polite`);let r=(e,t,n,r,i)=>{let a=kn(`button`,e,r,t);return a.type=`button`,a.className=`rpBtn`,a.setAttribute(`aria-label`,n),a.onclick=i,a};r(`rpClose`,`✕`,`Close photos`,n,()=>this.close());let i=kn(`div`,`rpStage`,t);this.img=kn(`img`,`rpImg`,i),this.img.onerror=()=>{this.img.alt=`This photo could not be loaded`},r(`rpPrev`,`‹`,`Previous photo`,i,()=>this.show(this.i-1)),r(`rpNext`,`›`,`Next photo`,i,()=>this.show(this.i+1)),this.strip=kn(`div`,`rpStrip`,t);let a=null;i.onpointerdown=e=>{a=e.clientX},i.onpointerup=e=>{a!==null&&Math.abs(e.clientX-a)>50&&this.show(this.i+(e.clientX<a?1:-1)),a=null},i.onpointercancel=()=>{a=null},addEventListener(`keydown`,e=>{if(!this.isOpen)e.code!==`KeyP`||e.repeat||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName)||document.querySelector(`.dlg.open`)||this.open();else if(!(e.metaKey||e.ctrlKey||e.altKey)){if(e.stopImmediatePropagation(),e.code===`Escape`||e.code===`KeyP`&&!e.repeat)this.close();else if(e.code===`ArrowRight`)this.show(this.i+1);else if(e.code===`ArrowLeft`)this.show(this.i-1);else if(e.code===`Tab`){let n=[...t.querySelectorAll(`button`)].filter(e=>e.offsetParent);n[(n.indexOf(document.activeElement)+(e.shiftKey?-1:1)+n.length)%n.length]?.focus()}else return;e.preventDefault()}},!0),fetch(On+`photos.json`).then(e=>e.ok?e.json():{}).then(e=>{this.sets=e,this.key=``}).catch(()=>void 0)}get isOpen(){return this.view.classList.contains(`open`)}enter(e,t){let n=e+`/`+(t?.id??``);if(n===this.key||this.isOpen||(this.key=n,this.list=t&&(this.sets[e]??this.sets.site)?.[t.id]||[],this.label=t?.label??``,this.card.classList.toggle(`on`,this.list.length>0),!this.list.length))return;let r=this.list.length;this.thumb.src=On+`thumbs/`+this.list[0].file,this.count.textContent=r===1?`View photo`:`View ${r} photos`,this.card.title=`Photo-realistic images of this room (P)`}open(){this.list.length&&(document.exitPointerLock?.(),this.from=document.activeElement,this.strip.replaceChildren(...this.list.map((e,t)=>{let n=document.createElement(`button`),r=document.createElement(`img`);return n.type=`button`,n.setAttribute(`aria-label`,e.title),r.src=On+`thumbs/`+e.file,r.alt=``,n.appendChild(r),n.onclick=()=>this.show(t),n})),this.view.classList.toggle(`one`,this.list.length===1),this.view.classList.add(`open`),this.show(0),document.getElementById(`rpClose`).focus())}close(){this.view.classList.remove(`open`),this.img.removeAttribute(`src`),this.from?.blur()}show(e){let t=this.list.length,n=this.list[this.i=(e+t)%t];this.img.alt=n.title,this.img.src=On+n.file,this.title.replaceChildren();let r=document.createElement(`b`);r.textContent=this.label,this.title.append(r,` ${n.title}${n.earlier?` · earlier design`:``}${t>1?` · ${this.i+1} of ${t}`:``}`),[...this.strip.children].forEach((e,t)=>{e.classList.toggle(`on`,t===this.i),t===this.i&&e.scrollIntoView({block:`nearest`,inline:`nearest`})}),t>1&&(new Image().src=On+this.list[(this.i+1)%t].file)}},jn=e=>e===0?`G`:String(e),Mn=120,Nn=2350,Pn=1.6,Fn=.9,In=class{group=new I;stops=[];sign=Ln(256,96);plate=Ln(256,640);constructor(e,t,n){this.group.name=`lift`;for(let n of t.rooms){if(n.type!==`lift`)continue;let r=t.doors.find(e=>e.kind===`lift`&&Math.abs(e.e-n.e)<1&&(e.hor?(e.c===n.y0||e.c===n.y1)&&e.a>=n.x0&&e.b<=n.x1:(e.c===n.x0||e.c===n.x1)&&e.a>=n.y0&&e.b<=n.y1));if(!r)continue;let i=(r.hor?n.y1-n.y0:n.x1-n.x0)-Mn;this.stops.push({room:n,def:r,n:e.levels.findIndex(e=>e.name===n.level),u0:(r.hor?n.x0:n.y0)+Mn,u1:(r.hor?n.x1:n.y1)-Mn,depth:i})}this.stops.length<2?this.stops.length=0:(this.stops.forEach(e=>this.build(e,n)),t.fixtures.forEach(e=>{let n=this.stops.find(n=>t.rooms[e.room]===n.room);n&&(e.a.y=e.b.y=(n.room.e+Nn-70)*V)}),this.show(0,0))}build(e,t){let n=e.def,r=n.e,i=n.inward,a=new Map,o=(e,t,o,s,l,u,d)=>{let f=(t-e)*V,p=(s-o)*V,m=(u-l)*V,h=n.hor?f:p,g=n.hor?p:f,_=(e+t)/2,v=n.c+i*(o+s)/2,y=le(new c(h,m,g),h,m,g),b=n.hor?B(_,v,r+(l+u)/2):B(v,_,r+(l+u)/2);y.translate(b.x,b.y,b.z),(a.get(d)??a.set(d,[]).get(d)).push(y)},s=this.steel,l=this.wall,u=this.dark,{u0:d,u1:f,depth:p}=e,m=n.hw+4;o(d,f,m,p,0,6,t.get(`granite`)),o(d,f,m,p,Nn,2380,this.white);let h=(d+f)/2;for(let e of[-1,1])o(h+e*330-170,h+e*330+170,p*.25,p*.8,2344,2352,t.get(`emissive`));let g=(e,t)=>{o(e,t,p-18,p,150,Nn,l)};o(d,f,p-6,p,0,Nn,u),o(d,d+6,m,p,0,Nn,u),o(f-6,f,m,p,0,Nn,u);for(let e=0;e<3;e++){let t=(f-d)/3,n=(p-m)/3;g(d+e*t+4,d+(e+1)*t-4);for(let[t,r]of[[d,d+18],[f-18,f]])o(t,r,m+e*n+4,m+(e+1)*n-4,150,Nn,l)}o(d,f,p-18-4,p,6,142,s),o(d,d+18+4,m,p,6,142,s),o(f-18-4,f,m,p,6,142,s),o(d+60,f-60,p-85,p-50,885,920,s);for(let e of[d+200,h,f-200])o(e-9,e+9,p-55,p-18,893,912,s);for(let[e,t,n,r]of[[d+50,d+85,d+18,d+55],[f-85,f-50,f-55,f-18]]){o(e,t,m+420,p-85,885,920,s);for(let e of[m+520,p-260])o(n,r,e-9,e+9,893,912,s)}let _=n.zt-r;o(d,n.a,m,m+18,0,Nn,s),o(n.b,f,m,m+18,0,Nn,s),o(n.a,n.b,m,m+18,_,Nn,s),o(n.a,n.b,-n.hw-10,m+18,0,4,s);let v=n.b+160;o(v-35,v+35,-n.hw-12,-n.hw,960,1120,s),o(v-14,v+14,-n.hw-16,-n.hw-11,1026,1054,t.get(`emissive`));for(let[e,t]of a){let n=new W(Se(t),e);n.receiveShadow=!0,this.group.add(n)}let y=(e,t,a,o,s,c,l)=>{let u=new W(new ze(s*V,c*V),e.mat),d=n.c+i*a,f=l?-i:i;u.position.copy(n.hor?B(t,d,r+o):B(d,t,r+o)),u.rotation.y=n.hor?f>0?Math.PI:0:f>0?Math.PI/2:-Math.PI/2,this.group.add(u)},b=(n.a+n.b)/2;y(this.sign,b,m+18+3,_+125,240,90,!1),y(this.sign,b,-n.hw-5,_+125,186,70,!0);let x=f-n.b>n.a-d?(n.b+f-18)/2:(d+18+n.a)/2;y(this.plate,x,m+18+3,1280,168,420,!1)}wall=new G({color:`#b9ab96`,roughness:.5,metalness:.08});steel=new G({color:`#a9aeb3`,roughness:.36,metalness:.3});dark=new G({color:`#2a2622`,roughness:.8});white=new G({color:`#f1eee8`,roughness:.8});shown=``;show(e,t,n=e){let r=`${e},${t},${n}`;if(r===this.shown)return;this.shown=r;let i=`#ffb347`,a=(e,n,r,i)=>{e.beginPath(),e.moveTo(n,r-t*i),e.lineTo(n+i,r+t*i*.7),e.lineTo(n-i,r+t*i*.7),e.fill()};{let{cx:n,cv:r}=this.sign;n.fillStyle=`#0c0d0f`,n.fillRect(0,0,r.width,r.height),n.fillStyle=i,n.font=`600 72px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(jn(e),t?160:128,52),t&&a(n,84,48,22),this.sign.tex.needsUpdate=!0}let{cx:o,cv:s}=this.plate;o.fillStyle=`#8d9297`,o.fillRect(0,0,s.width,s.height),o.fillStyle=`#0c0d0f`,o.fillRect(28,28,200,110),o.fillStyle=i,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`600 84px system-ui, sans-serif`,o.fillText(jn(e),t?156:128,88),t&&a(o,78,84,24);let c=this.stops.length,l=Math.min(150,460/c);this.stops.forEach((e,t)=>{let r=630-l*(t+.5),a=e.n===n;o.beginPath(),o.arc(128,r,l*.38,0,7),o.fillStyle=a?`#fff3dc`:`#d5d8db`,o.fill(),o.lineWidth=7,o.strokeStyle=a?i:`#5c6166`,o.stroke(),o.fillStyle=`#1b1d20`,o.font=`600 ${Math.round(l*.42)}px system-ui, sans-serif`,o.fillText(jn(e.n),128,r+3)}),this.plate.tex.needsUpdate=!0}};function Ln(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new U(n);return r.colorSpace=xe,r.anisotropy=4,{cv:n,cx:n.getContext(`2d`),tex:r,mat:new Pe({map:r})}}var Rn=class{st;turns;ride=null;here=null;cars=null;doors=null;ui=document.createElement(`div`);title=document.createElement(`div`);row=document.createElement(`div`);btns=new Map;state=``;bob=0;still=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e,t){this.st=e,this.turns=t,this.ui.id=`liftUi`,this.ui.className=`card`,this.title.id=`liftTitle`,this.title.setAttribute(`aria-live`,`polite`),this.row.id=`liftBtns`,this.ui.append(this.title,this.row),document.body.appendChild(this.ui),addEventListener(`keydown`,e=>{if(!this.here||e.repeat||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName))return;let t=e.code===`KeyG`?0:/^(Digit|Numpad)\d$/.test(e.code)?+e.code.slice(-1):-1,n=this.cars?.stops.find(e=>e.n===t);n&&this.go(n)})}get riding(){return!!this.ride}cancel(){this.ride&&(this.ride.doors.liftsShut=!1,this.ride.cars.show(this.ride.from.n,0),this.ride=null,this.bob=0)}go(e){!this.ride&&this.here&&this.cars&&this.doors&&e!==this.here&&(this.ride={cars:this.cars,doors:this.doors,from:this.here,to:e,t:0,phase:`close`},this.doors.liftsShut=!0,this.cars.show(this.here.n,0,e.n))}update(e,t,n,r){if(this.ride&&this.ride.cars!==t&&this.cancel(),this.cars=t,this.doors=n,this.ride)this.step(e,this.ride);else{let e=r?t.stops.find(e=>e.room===r)??null:null;this.here=e;let n=e??t.stops.find(e=>Math.abs(this.st.z-e.def.e)<600);n&&t.show(n.n,0)}this.draw()}step(e,t){let n=this.st,r=Math.sign(t.to.n-t.from.n),i=1.4+1.5*Math.abs(t.to.n-t.from.n);if(t.t+=e,t.phase===`close`){if(this.keepIn(t.from,1-Math.exp(-6*e)),this.turns()){let r=t.from.def,i=r.hor?r.inward>0?Math.PI:0:r.inward>0?-Math.PI/2:Math.PI/2,a=1-Math.exp(-3.2*e);n.yaw+=Math.atan2(Math.sin(i-n.yaw),Math.cos(i-n.yaw))*a,n.pitch+=(.04-n.pitch)*a}t.t>=Pn&&t.doors.liftShut(t.from.def)&&(t.t=0,t.phase=`move`)}else if(t.phase===`move`){let e=Math.min(1,t.t/i),a=e*e*(3-2*e),o=Math.round(t.from.n+(t.to.n-t.from.n)*a);t.cars.show(o,r,t.to.n);let s=e=>e>0&&e<.7?Math.sin(e/.7*Math.PI):0;if(this.bob=this.still?0:r*(14*s(i-t.t)-14*s(t.t))+Math.sin(t.t*47)*.8,t.t>=i){let e=e=>(e.def.a+e.def.b)/2,r=t.from.def,i=t.to.def,a=e(t.to)-e(t.from),o=i.c-r.c;n.x+=r.hor?a:o,n.y+=r.hor?o:a,n.z=t.to.def.e,n.vz=0,this.keepIn(t.to,1),this.here=t.to,this.bob=0,t.cars.show(t.to.n,0),t.doors.liftsShut=!1,t.t=0,t.phase=`open`}}else t.t>=Fn&&(this.ride=null)}keepIn(e,t){let n=e.def,r=this.st,i=(e,n,r)=>e+(Math.max(n,Math.min(r,e))-e)*t,a=[n.c+n.inward*(n.hw+360),n.c+n.inward*(e.depth-250)].sort((e,t)=>e-t);n.hor?(r.x=i(r.x,e.u0+250,e.u1-250),r.y=i(r.y,a[0],a[1])):(r.y=i(r.y,e.u0+250,e.u1-250),r.x=i(r.x,a[0],a[1]))}draw(){let e=this.here?`${this.here.room.id}|${this.ride?.to.room.id??``}|${this.ride?.phase??``}`:``;if(e===this.state||(this.state=e,this.ui.classList.toggle(`on`,!!this.here),!this.here||!this.cars))return;this.btns.has(this.here)||(this.btns.clear(),this.row.replaceChildren(...[...this.cars.stops].map(e=>{let t=document.createElement(`button`),n=document.createElement(`kbd`);return t.type=`button`,n.textContent=jn(e.n),t.append(n,` `+e.room.level),t.onclick=()=>{this.go(e),t.blur()},this.btns.set(e,t),t})));let t=this.ride;this.title.textContent=t?t.phase===`close`?`Doors closing`:t.phase===`move`?`Going ${t.to.n>t.from.n?`up`:`down`} to ${t.to.room.level}`:t.to.room.level:`Lift · choose a floor`,this.btns.forEach((e,n)=>{e.disabled=!!t||n===this.here,e.classList.toggle(`on`,t?n===t.to:n===this.here)})}},zn=7,Bn=class{renderer;scene;planes=[];rt=new q(1,1,{type:F,samples:4});cam=new Ve;frustum=new K;constructor(e,t,n){this.renderer=e,this.scene=t,n.updateMatrixWorld(!0),n.traverse(e=>{let t=e,n=t.material;if(!t.isMesh||!n?.name?.startsWith(`BathMirror`))return;let r=new p().fromBufferAttribute(t.geometry.getAttribute(`normal`),0).transformDirection(t.matrixWorld),i=new p().fromBufferAttribute(t.geometry.getAttribute(`position`),0).applyMatrix4(t.matrixWorld),a=new k({uniforms:{tD:{value:this.rt.texture},mT:{value:new R},tint:{value:n.color.clone()}},side:2,toneMapped:!1,vertexShader:`uniform mat4 mT; varying vec4 vP; void main() { vP = mT * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tD; uniform vec3 tint; varying vec4 vP; void main() { gl_FragColor = vec4(texture2DProj(tD, vP).rgb * tint, 1.0); }`}),o=new M().setFromObject(t),s={mesh:t,plain:n,live:a},c=this.planes.find(e=>e.n.dot(r)>.999&&Math.abs(e.n.dot(i)-e.n.dot(e.c))<.02&&e.box.distanceToPoint(i)<1);c?(c.panes.push(s),c.box.union(o)):this.planes.push({c:i,n:r,box:o,panes:[s]})})}frame(e,t,n){let r=t?this.pick(e):null;if(!r)n();else{this.reflect(r,e),r.panes.forEach(e=>{e.mesh.material=e.live});try{n()}finally{r.panes.forEach(e=>{e.mesh.material=e.plain})}}}pick(e){e.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(new R().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let t=null,n=zn;for(let r of this.planes){let i=r.box.distanceToPoint(e.position);i<n&&e.position.clone().sub(r.c).dot(r.n)>.02&&this.frustum.intersectsBox(r.box)&&(n=i,t=r)}return t}reflect(e,t){let n=this.cam,r=t=>t.addScaledVector(e.n,-2*t.clone().sub(e.c).dot(e.n)),i=new p(0,0,-1).applyQuaternion(t.quaternion),a=r(t.position.clone()),o=r(t.position.clone().add(i)),s=new p(0,1,0).applyQuaternion(t.quaternion).reflect(e.n);n.position.copy(a),n.up.copy(s),n.lookAt(o),n.near=t.near,n.far=t.far,n.updateMatrixWorld(),n.projectionMatrix.copy(t.projectionMatrix);let c=new fe().setFromNormalAndCoplanarPoint(e.n,e.c).applyMatrix4(n.matrixWorldInverse),l=new b,u=n.projectionMatrix.elements,d=new b(c.normal.x,c.normal.y,c.normal.z,c.constant);l.set((Math.sign(d.x)+u[8])/u[0],(Math.sign(d.y)+u[9])/u[5],-1,(1+u[10])/u[14]),d.multiplyScalar(2/d.dot(l)),u[2]=d.x,u[6]=d.y,u[10]=d.z+1-.003,u[14]=d.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let f=new R().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);for(let t of e.panes)t.live.uniforms.mT.value.multiplyMatrices(f,t.mesh.matrixWorld);let m=this.renderer,h=m.getDrawingBufferSize(new P).multiplyScalar(.8).floor(),g=m.getRenderTarget();(this.rt.width!==h.x||this.rt.height!==h.y)&&this.rt.setSize(h.x,h.y),e.panes.forEach(e=>{e.mesh.visible=!1});try{m.setRenderTarget(this.rt),m.clear(),m.render(this.scene,n)}finally{m.setRenderTarget(g),e.panes.forEach(e=>{e.mesh.visible=!0})}}},Vn=new Set([`steps`,`balcony`]),Hn=new Set([`closet`,`fridge`,`bookshelf`,`mirror`]),Un=e=>(e.x1-e.x0)*(e.y1-e.y0);function Wn(e,t){let n=(e,n,r)=>t.filter(t=>t!==r&&e>t.x0&&e<t.x1&&n>t.y0&&n<t.y1).sort((e,t)=>Un(e)-Un(t))[0];return(e.openings??[]).flatMap(e=>{let r=t.find(t=>t.id===e.room);if(!r||e.type!==`door`||e.leaf===`closed`)return[];let i=e.side??`south`,a=i===`south`||i===`north`,o=i===`south`||i===`west`?1:-1,s=i===`south`?r.y0:i===`north`?r.y1:i===`west`?r.x0:r.x1,c=(a?r.x0:r.y0)+(e.offset??0),l=c+(e.width??900),u=(c+l)/2,d=s-o*300;return[{own:r,other:a?n(u,d,r):n(d,u,r),hor:a,c:s,a:c,b:l,inward:o,leaf:e.leaf===void 0||e.leaf===!0,end:e.hinge===`end`}]})}var Gn=Math.PI/180;function Kn(e,t,n,r,i){let a=Math.sin(i*Gn),o=Math.cos(i*Gn),s=e=>{let t=-1e9,i=1e9;for(let[s,c,l,u]of[[n,a,e.x0,e.x1],[r,o,e.y0,e.y1]]){if(Math.abs(c)<1e-6){if(s<l||s>u)return[1e9,-1e9];continue}let e=(l-s)/c,n=(u-s)/c;t=Math.max(t,Math.min(e,n)),i=Math.min(i,Math.max(e,n))}return[t,i]},c=Math.max(0,s(e)[1]);for(let e of t){let[t,n]=s(e);n>=t&&n>0&&(c=Math.min(c,Math.max(0,t)))}return c}function qn(e,t,n,r){let i=t.own===e?t.inward:-t.inward,a=(t.a+t.b)/2,o=i>0?(t.hor?e.y1:e.x1)-t.c:t.c-(t.hor?e.y0:e.x0),s=(e,n)=>t.hor?[e,t.c+i*n]:[t.c+i*n,e],c=t.hor?i>0?0:180:i>0?90:270;if(o<1e3&&t.other&&t.own===e)for(let t of[1900,1600,1300,1e3]){let n=s(a,-t);if(t===1e3||!r(n[0],n[1],e.e))return[n[0],n[1],e.e,c,-.08]}let l=[];if(t.leaf&&t.own===e){let e=t.end?t.b:t.a,n=t.end?-40:40,r=s(e,0),i=s(e+n,t.b-t.a);l.push({x0:Math.min(r[0],i[0]),x1:Math.max(r[0],i[0]),y0:Math.min(r[1],i[1]),y1:Math.max(r[1],i[1])})}let u=n.concat(l),d=o<2600&&Un(e)<9e6,f=Math.max(0,(t.b-t.a)/2-300),p=[];for(let e=-65;e<=65;e+=5)p.push(e);let m=[...s(a,300),e.e,c,-.08],h=-1;for(let t of d?[100,250,400]:[350,550,750,950])for(let n of[0,150,-150,300,-300,600,-600]){if(t>o*.4||Math.abs(n)>f)continue;let[i,l]=s(a+n,t);if(r(i,l,e.e))continue;let g=[];for(let t=-110;t<=110;t+=5)g.push(Kn(e,u,i,l,c+t)**2);for(let r of p){let a=(r+110)/5,o=0;for(let e=-8;e<=8;e++)o+=g[a+e]*(1-Math.abs(e)/12);let s=o*(1-t/6e3)*(1-Math.abs(n)/6e3)*(1-Math.abs(r)/400);s>h&&(h=s,m=[i,l,e.e,(c+r+360)%360,d?-.22:-.08])}}return m}function Jn(e,t,n){let r=new Map;return e.levels.forEach((e,i)=>{let a=t.filter(t=>t.level===e.name),o=Wn(e,a),s=new Set,c=[],l=(e.furniture??[]).flatMap(e=>{let t=a.find(t=>t.id===e.room);if(!t||!e.at||(e.mount??0)>1500||(e.mount??0)+(e.height??(Hn.has(e.type)?2e3:0))<1550)return[];let n=ve.footprint(e),r=t.x0+e.at[0]-(n.centred?n.ex/2:0),i=t.y0+e.at[1]-(n.centred?n.ey/2:0);return[{x0:r,y0:i,x1:r+n.ex,y1:i+n.ey}]}),u=(e,t)=>{s.has(e)||(s.add(e),c.push(e),e.type!==`steps`&&r.set(e.id,qn(e,t,l,n)))};if(i===0){for(let e of o)if(e.own.type===`living`&&(!e.other||Vn.has(e.other.type))){u(e.own,e),e.other&&e.hor&&r.set(e.other.id,[(e.a+e.b)/2,e.c-e.inward*2700,e.other.e,e.inward>0?0:180,-.04]);break}}if(!c.length)for(let e of a)e.type===`stair`&&(s.add(e),c.push(e));for(let e=c.shift();e;e=c.shift())for(let t of o)t.own===e&&t.other?u(t.other,t):t.other===e&&u(t.own,t);for(let e of o)u(e.own,e);for(let e of a)e.type===`steps`&&!r.has(e.id)&&e.y1-e.y0<2200&&r.set(e.id,[(e.x0+e.x1)/2,e.y0-1500,e.e,0,-.08])}),r}var Q=256,Yn=200,Xn=()=>new Promise(e=>setTimeout(e,0));function Zn(e,t){let n=new Float32Array(e.count*t);for(let r=0;r<e.count;r++)n[r*t]=e.getX(r),n[r*t+1]=e.getY(r),t===3&&(n[r*t+2]=e.getZ(r));return n}async function Qn(e,n,r){e.updateMatrixWorld(!0);let i=[],a=e=>{if(n.has(e))return;let t=e;if(t.isMesh){let e=Array.isArray(t.material)?t.material[0]:t.material;e.isMeshStandardMaterial&&!e.transparent&&i.push(t)}e.children.forEach(a)};a(e);let o=[],c=new Map,l=new Map,u=[];for(let e of i){let t=Array.isArray(e.material)?e.material[0]:e.material;c.has(t)||(c.set(t,o.length),o.push(t),t.map?.image&&!l.has(t.map.source)&&u.length<Yn&&(l.set(t.map.source,u.length),u.push({img:t.map.image,flip:t.map.flipY})))}let d=new Uint8Array(Q*Q*4*Math.max(1,u.length)),f=document.createElement(`canvas`);f.width=f.height=Q;let m=f.getContext(`2d`,{willReadFrequently:!0}),h=await Promise.all(u.map(e=>createImageBitmap(e.img,{resizeWidth:Q,resizeHeight:Q,resizeQuality:`medium`}).catch(()=>null)));for(let e=0;e<u.length;e++){try{m.setTransform(1,0,0,u[e].flip?-1:1,0,u[e].flip?Q:0),m.clearRect(0,0,Q,Q),m.drawImage(h[e]??u[e].img,0,0,Q,Q),d.set(m.getImageData(0,0,Q,Q).data,e*Q*Q*4)}catch{d.fill(200,e*Q*Q*4,(e+1)*Q*Q*4)}e%8==7&&(r(`textures ${Math.round(100*e/u.length)}%`),await Xn())}let g=new ee(d,Q,Q,Math.max(1,u.length));g.format=s,g.type=oe,g.wrapS=g.wrapT=t,g.minFilter=de,g.magFilter=ye,g.generateMipmaps=!0,g.needsUpdate=!0;let _=new Float32Array(1024*Math.ceil(o.length*2/1024)*4);o.forEach((e,t)=>{let n=e.map?l.get(e.map.source)??-1:-1,r=e.emissiveMap?0:e.emissiveIntensity;_.set([e.color.r,e.color.g,e.color.b,n<0?-1:n+(e.map.colorSpace===`srgb`?1e3:0),e.emissive.r*r,e.emissive.g*r,e.emissive.b*r,Math.floor(Math.min(1,e.roughness)*100)+Math.min(.99,e.metalness*.99)],t*8)});let v=[],b=new Map,x=[],S=new p,C=new R,w=new R,T=new p,E=[1,0,0,0,1,0,0,0,1];for(let e=0;e<i.length;e++){let t=i[e],n=t.geometry,a=Array.isArray(t.material)?t.material[0]:t.material,o=b.get(n.uuid);if(o===void 0){let s=n.getAttribute(`position`),c=n.getAttribute(`uv`),l=n.index?new Uint32Array(n.index.array):Uint32Array.from({length:s.count},(e,t)=>t);n.boundingBox||n.computeBoundingBox(),n.boundingBox.getSize(S).multiply(t.getWorldScale(T));let u=S.length(),d=/leaves|leaf|foliage|plant|grass|fern|pebble/i.test(t.name+a.name);o=v.length,b.set(n.uuid,o),v.push({pos:Zn(s,3),uv:c&&a.map?Zn(c,2):null,index:l,rough:d,budget:t.name.startsWith(`batch:`)?1e9:d?700:u<.25?100:u<.8?450:u<1.6?1200:2500}),e%12==0&&(r(`house ${Math.round(100*e/i.length)}%`),await Xn())}a.map?.matrixAutoUpdate&&a.map.updateMatrix();let s=a.map?a.map.matrix.elements.slice():E,l=t;for(let e=0;e<(l.isInstancedMesh?l.count:1);e++)C.copy(t.matrixWorld),l.isInstancedMesh&&(l.getMatrixAt(e,w),C.multiply(w)),x.push({geo:o,mat:c.get(a),two:a.side===2,m:C.elements.slice(),uv:s})}r(`ray tree`),await Xn();let D=new Worker(new URL(new URL(`bvh.worker-B_5vkQ5F.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),O=await new Promise((e,t)=>{D.onmessage=n=>n.data.error?t(Error(n.data.error)):e(n.data),D.onerror=e=>t(Error(e.message||`worker failed`));let n=new Set;v.forEach(e=>{n.add(e.pos.buffer),n.add(e.index.buffer),e.uv&&n.add(e.uv.buffer)}),D.postMessage({geos:v,insts:x},[...n])}).finally(()=>D.terminate()),k=(e,t)=>{let n=new He(e,t,e.length/4/t,s,e instanceof Uint16Array?F:y);return n.needsUpdate=!0,n.onUpdate=()=>{n.image.data=null,n.onUpdate=null},n};h.forEach(e=>e?.close());let A={nodes:k(O.nodes,O.width),tris:k(O.tris,O.width),uvs:k(O.uvs,O.width),mats:k(_,1024),maps:g,count:O.count};return{...A,dispose(){A.nodes.dispose(),A.tris.dispose(),A.uvs.dispose(),A.mats.dispose(),g.dispose()}}}var $n=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,er=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp samplerCube;
in vec2 vUv;
vec2 octE(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * s; }
vec3 octD(vec2 e) { vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); n.xy = (1.0 - abs(n.yx)) * s; } return normalize(n); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,tr=e=>`
uniform vec4 uRR[${e}]; uniform vec4 uRI[${e}]; uniform vec2 uRS[${e}]; uniform vec2 uEx; uniform sampler2D uLT; uniform int uNR; uniform float uLights, uExtL; uniform vec3 uLightCol;
vec4 lt(int i, int k) { int b = i * 4 + k; return texelFetch(uLT, ivec2(b & 1023, b >> 10), 0); }
/** one fixture, no shadow: the same falloff as the normal walkthrough. L returns the vector to the lit point of the fixture */
vec3 fixtureAt(int i, vec3 P, vec3 N, out vec3 L) {
  vec4 t0 = lt(i, 0), t1 = lt(i, 1); vec3 AB = t1.xyz - t0.xyz; float ab = dot(AB, AB), u = ab > 1e-6 ? clamp(dot(P - t0.xyz, AB) / ab, 0.0, 1.0) : 0.0;
  L = t0.xyz + AB * u - P; float d2 = dot(L, L); vec4 t3 = lt(i, 3); if (d2 > t3.w * t3.w) return vec3(0.0);
  float d = sqrt(d2); vec3 l = L / max(d, 1e-4); vec4 t2 = lt(i, 2); float s = smoothstep(t1.w, t0.w, dot(t2.xyz, -l));
  return t3.rgb * clamp((dot(N, l) + 0.25) / 1.25, 0.0, 1.0) * t2.w * s / (d2 * 0.6 + 0.6) * (1.0 - smoothstep(0.55 * t3.w, t3.w, d));
}
int roomOf(vec3 P) { for (int i = 0; i < ${e}; i++) { if (i >= uNR) break; vec4 r = uRR[i], f = uRI[i]; if (P.x > r.x - 0.02 && P.x < r.z + 0.02 && P.z > r.y - 0.02 && P.z < r.w + 0.02 && P.y > f.x - 0.2 && P.y < f.y + 0.03) return i; } return -1; }
void lightsOf(int room, out int s, out int n, out float k) { if (room >= 0) { s = int(uRS[room].x); n = int(uRS[room].y); k = uLights; } else { s = int(uEx.x); n = int(uEx.y); k = uExtL; } }
`,nr=e=>er+`
layout(location = 0) out vec4 oDif; layout(location = 1) out vec4 oSpc;
uniform sampler2D gAlb, gNor, gDep; uniform sampler2D tNodes, tTris, tUvs, tMats; uniform sampler2DArray tMaps; uniform samplerCube tSky;
uniform mat4 uInvVP; uniform vec3 uCam; uniform vec2 uFull, uLow; uniform int uFrame; uniform vec3 uSunDir, uSunCol; uniform float uSkyK, uGiK;


uint rs;
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float h1() { rs = pcg(rs); return float(rs >> 8u) / 16777216.0; }
float rnd() { return fract(h1() + float(uFrame) * 0.6180339887); }
/** low-discrepancy over frames, random over pixels: converges much faster than plain noise */
vec2 rnd2() { float a = h1(), b = h1(); return fract(vec2(a, b) + float(uFrame) * vec2(0.7548776662, 0.5698402910)); }

vec4 tf(sampler2D t, int i) { return texelFetch(t, ivec2(i & 2047, i >> 11), 0); }
/** entry distance into a box, or 1e9 when the ray misses it (or enters beyond tm) */
float boxT(vec3 oi, vec3 inv, vec3 a, vec3 b, float tm) { vec3 p = a * inv - oi, q = b * inv - oi, lo = min(p, q), hi = max(p, q); float t0 = max(max(lo.x, lo.y), max(lo.z, 0.0)), t1 = min(min(hi.x, hi.y), min(hi.z, tm)); return t0 <= t1 ? t0 : 1e9; }
struct Hit { float t; int tri; vec2 bc; };
/** Nearest hit closer than tm; anyHit stops at the first one (shadow rays). The traced copy of the furniture is simplified, so a ray that leaves a
 *  visible surface may start just inside it: back faces closer than skin are ignored. Back faces of one-sided materials never count, just as they are never drawn. */
bool trace(vec3 o, vec3 d, float tm, bool anyHit, float skin, out Hit h) {
  d = mix(d, vec3(1e-6), lessThan(abs(d), vec3(1e-6))); vec3 inv = 1.0 / d, oi = o * inv; h.t = tm; h.tri = -1; h.bc = vec2(0.0);
  int st[24]; int sp = 0, n = 0;
  for (int it = 0; it < 220; it++) {
    if (n >= 0) {   // branch: test both children together, go to the nearer one, remember the other
      ivec2 c = ivec2((n * 4) & 2047, (n * 4) >> 11); vec4 a = texelFetch(tNodes, c, 0), b = texelFetch(tNodes, c + ivec2(1, 0), 0), e = texelFetch(tNodes, c + ivec2(2, 0), 0), f = texelFetch(tNodes, c + ivec2(3, 0), 0);
      float tl = boxT(oi, inv, a.xyz, b.xyz, h.t), tr = boxT(oi, inv, e.xyz, f.xyz, h.t); int l = int(a.w), r = int(b.w);
      if (tl < 1e8 && tr < 1e8) { bool lf = tl <= tr; n = lf ? l : r; if (sp < 24) st[sp++] = lf ? r : l; continue; }
      if (tl < 1e8) { n = l; continue; } if (tr < 1e8) { n = r; continue; }
    } else {
      int k = -n - 1, f = k >> 3, c = k & 7;
      for (int i = f; i < f + c; i++) {
        vec3 A = tf(tTris, i * 3).xyz, e2 = tf(tTris, i * 3 + 2).xyz, p = cross(d, e2); vec4 E = tf(tTris, i * 3 + 1); vec3 e1 = E.xyz; float det = dot(e1, p); if (abs(det) < 1e-12) continue; float iv = 1.0 / det;
        vec3 s = o - A; float u = dot(s, p) * iv; if (u < 0.0 || u > 1.0) continue;
        vec3 q = cross(s, e1); float v = dot(d, q) * iv; if (v < 0.0 || u + v > 1.0) continue;
        float t = dot(e2, q) * iv; if (t > (skin > 0.0 ? 0.02 : 1e-4) && t < h.t && !(det < 0.0 && (E.w < 0.5 || t < skin))) { h.t = t; h.tri = i; h.bc = vec2(u, v); if (anyHit) return true; }
      }
    }
    if (sp == 0) break; n = st[--sp];
  }
  return h.tri >= 0;
}
${tr(e)}
/** fixture light at a ray hit: a few random fixtures of that room stand in for all of them */
vec3 roomLight(vec3 P, vec3 N, int picks) {
  int s, n; float k; lightsOf(roomOf(P + N * 0.05), s, n, k); if (n == 0 || k <= 0.0) return vec3(0.0);
  vec3 sum = vec3(0.0), L; int m = min(picks, n); float r = rnd();
  for (int j = 0; j < m; j++) sum += fixtureAt(s + min(n - 1, int((float(j) + r) / float(m) * float(n))), P, N, L);
  return sum * float(n) / float(m) * k * uLightCol * 0.9;
}
vec3 sky(vec3 d) { if (d.y < -0.02) return vec3(0.09, 0.085, 0.075) * lum(uSunCol) + vec3(0.002); vec3 c = min(texture(tSky, d).rgb, vec3(12.0)) * uSkyK; return mix(c, vec3(lum(c)), 0.55); }
void surf(Hit h, vec3 d, out vec3 N, out vec3 alb, out vec3 emi, out float metal, float lod) {
  vec4 A = tf(tTris, h.tri * 3); N = normalize(cross(tf(tTris, h.tri * 3 + 1).xyz, tf(tTris, h.tri * 3 + 2).xyz)); if (dot(N, d) > 0.0) N = -N;
  int m = int(A.w) * 2; vec4 c = texelFetch(tMats, ivec2(m & 1023, m >> 10), 0), e = texelFetch(tMats, ivec2((m + 1) & 1023, (m + 1) >> 10), 0);
  alb = c.rgb; emi = e.rgb; metal = fract(e.w);
  if (c.w >= 0.0) { vec4 u0 = tf(tUvs, h.tri * 2); vec2 u2 = tf(tUvs, h.tri * 2 + 1).xy, uv = u0.xy * (1.0 - h.bc.x - h.bc.y) + u0.zw * h.bc.x + u2 * h.bc.y; bool sr = c.w >= 1000.0; vec3 t = textureLod(tMaps, vec3(uv, sr ? c.w - 1000.0 : c.w), lod).rgb; alb *= sr ? pow(t, vec3(2.2)) : t; }
}
/** light arriving along a ray */
vec3 radiance(vec3 o, vec3 d, int picks, float lod, float skin, out float dist) {
  Hit h; if (!trace(o, d, 60.0, false, skin, h)) { dist = 60.0; return sky(d); } dist = h.t;
  vec3 N, alb, emi; float metal; surf(h, d, N, alb, emi, metal, lod); vec3 P = o + d * h.t + N * 0.004, G = roomLight(P, N, picks);
  float nl = dot(N, uSunDir); if (nl > 0.0 && lum(uSunCol) > 0.002) { Hit s; if (!trace(P, uSunDir, 60.0, true, 0.0, s)) G += uSunCol * nl; }
  return emi + alb * (G + 0.22 * lum(G) + 0.012);   // the small extra stands in for later bounces
}
void basis(vec3 n, out vec3 t, out vec3 b) { float s = n.z >= 0.0 ? 1.0 : -1.0, a = -1.0 / (s + n.z), c = n.x * n.y * a; t = vec3(1.0 + s * n.x * n.x * a, s * c, -s * n.x); b = vec3(c, s + n.y * n.y * a, -n.y); }
void main() {
  ivec2 fp = ivec2(gl_FragCoord.xy / uLow * uFull); vec4 gn = texelFetch(gNor, fp, 0); oDif = vec4(0.0, 0.0, 0.0, 1.0); oSpc = vec4(0.0);
  if (gn.x < 0.5) return; float z = texelFetch(gDep, fp, 0).r; if (z >= 1.0) return;
  rs = uint(gl_FragCoord.x) * 1973u + uint(gl_FragCoord.y) * 9277u + 7u;   // per pixel; frames advance inside rnd / rnd2
  vec4 w = uInvVP * vec4((vec2(fp) + 0.5) / uFull * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); vec3 P = w.xyz / w.w, N = octD(gn.xy - 2.0), V = normalize(uCam - P); float cd = distance(uCam, P);
  vec3 O = P + N * (0.004 + 0.0012 * cd) + V * 0.002; float rough = texelFetch(gAlb, fp, 0).a, dist; vec3 T, B; basis(N, T, B);
  // 1. bounced light and sky light
  vec2 r = rnd2(); float ph = 6.2831853 * r.x, sr = sqrt(r.y); vec3 d = normalize(T * cos(ph) * sr + B * sin(ph) * sr + N * sqrt(1.0 - r.y));
  vec3 G = radiance(O, d, 3, 3.0, 0.1, dist) * uGiK; float lg = lum(G); G *= min(1.0, 3.0 / max(lg, 1e-4));
  // 2. soft shadows from the fixtures: pick one in proportion to its light here and test it
  float vis = 1.0; { int s, n; float k; lightsOf(roomOf(P + N * 0.06), s, n, k);
    if (n > 0 && k > 0.0) { int m = min(n, 10); vec2 q = rnd2(); float tot = 0.0, u = q.x; vec3 pick = vec3(0.0), L; int pi = -1;
      for (int j = 0; j < m; j++) { int i = s + (m == n ? j : min(n - 1, int((float(j) + q.y) / float(m) * float(n)))); float wt = lum(fixtureAt(i, P, N, L)); if (wt <= 0.0) continue; tot += wt; float p = wt / tot; if (u < p) { pi = i; u /= p; } else u = (u - p) / (1.0 - p); }
      if (pi >= 0) { vec3 a = lt(pi, 0).xyz, b = lt(pi, 1).xyz; fixtureAt(pi, P, N, L); vec2 q2 = rnd2(); vec3 near = P + L, along = b - a; float len = length(along);
        vec3 target = len > 0.05 ? near + along / len * (q2.x - 0.5) * min(len, 0.8) : near + (vec3(q2, rnd()) - 0.5) * 0.12; vec3 to = target - O; float dl = length(to); Hit h;
        if (dl > 0.35 && trace(O, to / dl, dl - 0.3, true, 0.1, h)) vis = 0.0; } } }
  // 3. reflections
  vec3 S = G; float sd = 0.0;
  if (rough < 0.6) { float a = max(0.0004, rough * rough); vec2 q = rnd2(); q.y *= 0.92; float ct = sqrt((1.0 - q.y) / (1.0 + (a * a - 1.0) * q.y)), st = sqrt(max(0.0, 1.0 - ct * ct)), f = 6.2831853 * q.x; vec3 H = normalize(T * cos(f) * st + B * sin(f) * st + N * ct), R = reflect(-V, H); if (dot(R, N) < 0.01) R = normalize(R + N * (0.02 - dot(R, N)));
    S = radiance(O, R, 4, rough * 6.0, 0.05, sd); float ls = lum(S); S *= min(1.0, 8.0 / max(ls, 1e-4)); }
  oDif = vec4(G, vis); oSpc = vec4(S, sd);
}`,rr=er+`
layout(location = 0) out vec4 oDif; layout(location = 1) out vec4 oSpc; layout(location = 2) out vec4 oAux;
uniform sampler2D tDif, tSpc, hDif, hSpc, hAux, gNor, gAlb, gDep; uniform mat4 uInvVP, uPrevVP; uniform vec3 uCam, uPrevCam; uniform vec2 uFull, uLow; uniform float uMaxLen, uMoving; uniform bool uReset;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), fp = ivec2(gl_FragCoord.xy / uLow * uFull); vec4 gn = texelFetch(gNor, fp, 0), d = texelFetch(tDif, p, 0), s = texelFetch(tSpc, p, 0); float vis = d.a;
  if (gn.x < 0.5) { oDif = vec4(0.0); oSpc = vec4(0.0); oAux = vec4(0.0); return; }
  float z = texelFetch(gDep, fp, 0).r; vec2 uv = (vec2(fp) + 0.5) / uFull; vec4 w = uInvVP * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); vec3 P = w.xyz / w.w, N = octD(gn.xy - 2.0); float rough = texelFetch(gAlb, fp, 0).a, dist = distance(P, uCam);
  float len = 0.0; vec4 hd = vec4(0.0), hs = vec4(0.0);
  if (!uReset) { vec4 c = uPrevVP * vec4(P, 1.0); vec2 q = c.xy / c.w * 0.5 + 0.5; float ed = distance(P, uPrevCam);
    if (c.w > 0.0 && all(greaterThan(q, vec2(0.0))) && all(lessThan(q, vec2(1.0)))) { q += (gl_FragCoord.xy / uLow - uv); vec2 t = q * uLow - 0.5; ivec2 b = ivec2(floor(t)); vec2 f = t - vec2(b); float ws = 0.0;
      float tol = 0.02 * ed / max(0.15, abs(dot(N, normalize(uCam - P)))) + 0.01;
      for (int j = 0; j < 4; j++) { ivec2 o = ivec2(j & 1, j >> 1), k = b + o; if (any(lessThan(k, ivec2(0))) || any(greaterThanEqual(k, ivec2(uLow)))) continue; vec4 a = texelFetch(hAux, k, 0); if (a.w < 0.5 || abs(a.z - ed) > tol || dot(octD(a.xy), N) < 0.85) continue;
        float wt = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); if (wt < 0.001) continue; hd += texelFetch(hDif, k, 0) * wt; hs += texelFetch(hSpc, k, 0) * wt; ws += wt; }
      if (ws > 0.01) { hd /= ws; hs /= ws; len = hd.a; } } }
  len = min(len + 1.0, uMaxLen); float a = 1.0 / len, sm = mix(1.0, mix(1.5, 14.0, smoothstep(0.05, 0.4, rough)), uMoving), as = max(a, uMoving > 0.5 ? 1.0 / sm : a);
  oDif = vec4(mix(hd.rgb, d.rgb, a), len); oSpc = vec4(mix(hs.rgb, s.rgb, as), mix(hs.a, vis, a)); oAux = vec4(octE(N), dist, 1.0);
}`,ir=er+`
layout(location = 0) out vec4 oDif; layout(location = 1) out vec4 oSpc;
uniform sampler2D tDif, tSpc, tAux, gAlb; uniform int uStep; uniform vec2 uFull, uLow;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), mx = ivec2(uLow) - 1; vec4 a = texelFetch(tAux, p, 0), d0 = texelFetch(tDif, p, 0), s0 = texelFetch(tSpc, p, 0); if (a.w < 0.5) { oDif = d0; oSpc = s0; return; }
  vec3 N = octD(a.xy); float len = d0.a, relax = 1.0 / sqrt(len), ld = lum(d0.rgb), ls = lum(s0.rgb), rough = texelFetch(gAlb, ivec2(gl_FragCoord.xy / uLow * uFull), 0).a, st = float(uStep);
  float kd = 6.0 * relax + 0.06, kv = 3.0 * relax + 0.05, ks = (4.0 * relax + 0.04) * smoothstep(0.03, 0.35, rough), wd = 1.0, wv = 1.0, ws = 1.0; vec3 D = d0.rgb, S = s0.rgb; float V = s0.a;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; ivec2 q = p + ivec2(x, y) * uStep; if (any(lessThan(q, ivec2(0))) || any(greaterThan(q, mx))) continue;
    vec4 b = texelFetch(tAux, q, 0); if (b.w < 0.5) continue; float g = (x == 0 || y == 0 ? 0.6 : 0.36) * pow(max(dot(N, octD(b.xy)), 0.0), 48.0) * exp(-abs(a.z - b.z) / (0.012 * a.z * st + 0.01)); if (g < 0.002) continue;
    vec4 d = texelFetch(tDif, q, 0), s = texelFetch(tSpc, q, 0); float w1 = g * exp(-abs(lum(d.rgb) - ld) / (kd * (ld + 0.03))), w2 = g * exp(-abs(s.a - s0.a) / kv), w3 = ks > 0.001 ? g * exp(-abs(lum(s.rgb) - ls) / (ks * (ls + 0.03))) : 0.0;
    D += d.rgb * w1; wd += w1; V += s.a * w2; wv += w2; S += s.rgb * w3; ws += w3; }
  oDif = vec4(D / wd, len); oSpc = vec4(S / ws, V / wv);
}`,ar=e=>er+tr(e)+`
layout(location = 0) out vec4 oCol;
uniform sampler2D gCol, gAlb, gNor, gDep, tDif, tSpc, tAux; uniform mat4 uInvVP; uniform vec3 uCam; uniform vec2 uFull, uLow; uniform float uLampK;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 c = texelFetch(gCol, p, 0), gn = texelFetch(gNor, p, 0); if (gn.x < 0.5) { oCol = vec4(c.rgb, 1.0); return; }
  vec4 al = texelFetch(gAlb, p, 0); vec3 alb = al.rgb * al.rgb, N = octD(gn.xy - 2.0); float rough = al.a, metal = clamp(gn.z, 0.0, 1.0), z = texelFetch(gDep, p, 0).r;
  vec4 w = uInvVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); vec3 P = w.xyz / w.w, V = normalize(uCam - P); float dist = distance(P, uCam);
  vec2 t = vUv * uLow - 0.5; ivec2 b = ivec2(floor(t)); vec2 f = t - vec2(b); vec4 D = vec4(0.0), S = vec4(0.0); float ws = 0.0;
  for (int j = 0; j < 4; j++) { ivec2 o = ivec2(j & 1, j >> 1), k = clamp(b + o, ivec2(0), ivec2(uLow) - 1); vec4 a = texelFetch(tAux, k, 0); if (a.w < 0.5) continue; float wt = ((o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y) + 0.01) * (exp(-abs(a.z - dist) / (0.01 * dist + 0.01)) + 1e-4) * (pow(max(dot(octD(a.xy), N), 0.0), 16.0) + 1e-3); D += texelFetch(tDif, k, 0) * wt; S += texelFetch(tSpc, k, 0) * wt; ws += wt; }
  if (ws < 0.02) { D = S = vec4(0.0); ws = 0.0;   // thin edge: no close match among the nearest ray pixels, so look a little further out
    for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { ivec2 k = clamp(ivec2(vUv * uLow) + ivec2(x, y), ivec2(0), ivec2(uLow) - 1); vec4 a = texelFetch(tAux, k, 0); if (a.w < 0.5) continue; float wt = (exp(-abs(a.z - dist) / (0.02 * dist + 0.02)) + 1e-4) * (pow(max(dot(octD(a.xy), N), 0.0), 8.0) + 1e-2) / (1.0 + float(x * x + y * y)); D += texelFetch(tDif, k, 0) * wt; S += texelFetch(tSpc, k, 0) * wt; ws += wt; } }
  if (ws > 0.0) { D /= ws; S /= ws; } else S.a = 1.0;
  float nv = clamp(dot(N, V), 0.02, 1.0); vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a4 = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y; vec2 ab = vec2(-1.04, 1.04) * a4 + r.zw;
  vec3 F0 = mix(vec3(0.04), alb, metal), F = F0 * ab.x + ab.y;
  vec3 lamp = vec3(0.0), spk = vec3(0.0), L; { int s, n; float k; lightsOf(roomOf(P + N * 0.06), s, n, k); if (k > 0.0) for (int i = s; i < s + n; i++) { vec3 e = fixtureAt(i, P, N, L); if (e.r <= 0.0) continue; lamp += e; vec3 l = normalize(L); spk += e * pow(max(dot(N, normalize(l + V)), 0.0), 120.0) * step(0.0, dot(N, l)); } vec3 q = k * uLightCol * S.a * uLampK; lamp *= q * 0.9; spk *= q * smoothstep(0.7, 0.2, rough) * 0.6; }
  vec3 o = c.rgb + alb * (1.0 - metal) * (lamp + D.rgb) + S.rgb * F + spk, g = pow(max(o, vec3(0.0)) / 0.2, vec3(1.18)) * 0.2;   // a little photographic contrast and colour
  oCol = vec4(max(mix(vec3(lum(g)), g, 1.08), vec3(0.0)), 1.0);
}`,or=(e,t)=>new k({glslVersion:v,vertexShader:$n,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t&&typeof t==`object`&&`value`in t?t:{value:t}])),depthTest:!1,depthWrite:!1,toneMapped:!1,blending:0}),sr=e=>new q(1,1,{count:e,type:F,minFilter:H,magFilter:H,depthBuffer:!1}),cr=()=>new P,lr=()=>new p,ur=()=>new R,dr=class extends qe{renderer;scene;camera;rays;tod;g;ray=sr(2);hist=[sr(3),sr(3)];flt=[sr(2),sr(2)];fsq=new Xe;cube=new i(64,{type:F});cubeCam=new u(1,1e6,this.cube);skyScene=new T;u={uInvVP:{value:ur()},uPrevVP:{value:ur()},uCam:{value:lr()},uPrevCam:{value:lr()},uFull:{value:cr()},uLow:{value:cr()}};mTrace;mTemp;mDen;mComp;vp=ur();frame=0;still=0;flip=0;resetNext=!0;w=1;h=1;key=``;sunKey=``;level;levels=[.7,.5,.4,.3,.22];ms=0;n=0;before=0;hold=0;lastT=0;constructor(e,t,n,r,i,a,o){super(),this.renderer=e,this.scene=t,this.camera=n,this.rays=r,this.tod=a,this.needsSwap=!1,this.level=o?2:1,this.g=new q(1,1,{count:3,type:F,samples:o?2:4,minFilter:H,magFilter:H}),this.g.textures[1].type=oe,this.g.depthTexture=new ae(1,1,N);let[s,c,l]=this.g.textures,u=this.g.depthTexture,d=i.u,f={uRR:d.uRR,uRI:d.uRI,uRS:d.uRS,uEx:d.uEx,uLT:d.uLT,uNR:d.uNR,uLights:d.uLights,uExtL:d.uExtL,uLightCol:d.uLightCol};this.mTrace=or(nr(d.uRR.value.length),{...this.u,gAlb:c,gNor:l,gDep:u,tNodes:r.nodes,tTris:r.tris,tUvs:r.uvs,tMats:r.mats,tMaps:r.maps,tSky:this.cube.texture,uFrame:0,uSunDir:{value:lr()},uSunCol:{value:lr()},uSkyK:.24,uGiK:.75,...f}),this.mTemp=or(rr,{...this.u,tDif:null,tSpc:null,hDif:null,hSpc:null,hAux:null,gNor:l,gAlb:c,gDep:u,uMaxLen:32,uMoving:0,uReset:!0}),this.mDen=or(ir,{...this.u,tDif:null,tSpc:null,tAux:null,gAlb:c,uStep:1}),this.mComp=or(ar(d.uRR.value.length),{...this.u,...f,gCol:s,gAlb:c,gNor:l,gDep:u,tDif:null,tSpc:null,tAux:null,uLampK:.66})}hooked=[];hook(e){let t=this.renderer.getContext(),n=[t.COLOR_ATTACHMENT0,t.NONE,t.NONE],r=[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1,t.COLOR_ATTACHMENT2];for(let e of this.hooked)e.own?e.o.onBeforeRender=e.prev:delete e.o.onBeforeRender,delete e.o.onAfterRender;this.hooked=[],e&&this.scene.traverse(e=>{let i=e.material;if(!i||(Array.isArray(i)?i:[i]).every(e=>e.defines&&`ULTRA`in e.defines))return;let a=Object.prototype.hasOwnProperty.call(e,`onBeforeRender`),o=e.onBeforeRender;this.hooked.push({o:e,own:a,prev:o}),e.onBeforeRender=(...r)=>{o.apply(e,r),this.renderer.getRenderTarget()===this.g&&t.drawBuffers(n)},e.onAfterRender=()=>{this.renderer.getRenderTarget()===this.g&&t.drawBuffers(r)}})}get tune(){return{trace:this.mTrace.uniforms,comp:this.mComp.uniforms,reset:()=>this.reset()}}get info(){return{rays:this.levels[this.level],still:this.still,tris:this.rays.count,w:this.w,h:this.h}}async warm(){let e=new T,t=this.renderer.getRenderTarget();for(let t of[this.mTrace,this.mTemp,this.mDen,this.mComp]){let n=new W(new ze(2,2),t);n.frustumCulled=!1,e.add(n)}this.renderer.setRenderTarget(this.ray);let n=this.renderer.compileAsync(e,this.camera);this.renderer.setRenderTarget(t),await n}reset(){this.resetNext=!0,this.still=0}setSize(e,t){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),(e!==this.w||t!==this.h)&&(this.w=e,this.h=t,this.g.setSize(e,t)),this.sizeRays()}sizeRays(){let e=this.levels[this.level],t=Math.max(1,Math.round(this.w*e)),n=Math.max(1,Math.round(this.h*e));if(this.ray.width!==t||this.ray.height!==n){for(let e of[this.ray,...this.hist,...this.flt])e.setSize(t,n);this.u.uFull.value.set(this.w,this.h),this.u.uLow.value.set(t,n),this.reset()}}pace(e){let t=e-this.lastT;if(this.lastT=e,t>400||document.hidden||(this.ms+=t,++this.n<24))return;let n=this.ms/this.n;this.ms=this.n=0,e<this.hold||(this.before&&n>this.before*.88?(this.level--,this.before=0,this.hold=e+15e3,this.sizeRays()):(this.before=0,n>40&&this.level<this.levels.length-1?(this.before=n,this.level++,this.sizeRays()):n<18&&this.level>0&&this.still<5&&(this.level--,this.hold=e+6e3,this.sizeRays())))}draw(e,t){this.fsq.material=e,this.renderer.setRenderTarget(t),this.fsq.render(this.renderer)}light(){let e=this.mTrace.uniforms,t=this.tod.sun,n=this.tod.moon,r=t.visible?t:n,i=e.uSunDir.value.copy(r.position).sub(r.target.position).normalize();e.uSunCol.value.set(r.color.r,r.color.g,r.color.b).multiplyScalar(r.intensity/Math.PI);let a=this.tod.sky.material.uniforms.sunPosition.value.toArray().map(e=>e.toFixed(3)).join();if(a!==this.sunKey){this.sunKey=a;let e=this.tod.sky,t=e.parent;this.skyScene.add(e),this.cubeCam.update(this.renderer,this.skyScene),t.add(e)}let o=[a,e.uLights.value,e.uExtL.value.toFixed(2),i.x.toFixed(3)].join(`|`);o!==this.key&&(this.key=o,this.reset())}render(e,t,n){this.pace(performance.now());let r=e.autoClear;e.autoClear=!0,this.light(),e.setRenderTarget(this.g),e.render(this.scene,this.camera),e.autoClear=!1;let i=this.u,a=this.camera;i.uPrevVP.value.copy(this.vp),i.uPrevCam.value.copy(i.uCam.value),this.vp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i.uInvVP.value.copy(this.vp).invert(),a.getWorldPosition(i.uCam.value);let o=0;for(let e=0;e<16;e++)o=Math.max(o,Math.abs(this.vp.elements[e]-i.uPrevVP.value.elements[e]));let s=o>2e-5;if(this.still=s?0:this.still+1,this.still<400||this.resetNext){let e=this.hist[this.flip],t=this.hist[this.flip^=1],n=this.mTemp.uniforms,r=this.mDen.uniforms;this.mTrace.uniforms.uFrame.value=++this.frame&4095,this.draw(this.mTrace,this.ray),n.tDif.value=this.ray.textures[0],n.tSpc.value=this.ray.textures[1],[n.hDif.value,n.hSpc.value,n.hAux.value]=e.textures,n.uMoving.value=+!!s,n.uMaxLen.value=s?40:400,n.uReset.value=this.resetNext,this.resetNext=!1,this.draw(this.mTemp,t);let i=t;r.tAux.value=t.textures[2],(this.still>150?[1]:this.still>60?[1,2]:[1,2,4,8]).forEach((e,t)=>{r.tDif.value=i.textures[0],r.tSpc.value=i.textures[1],r.uStep.value=e,this.draw(this.mDen,this.flt[t&1]),i=this.flt[t&1]});let a=this.mComp.uniforms;a.tDif.value=i.textures[0],a.tSpc.value=i.textures[1],a.tAux.value=t.textures[2]}this.draw(this.mComp,this.renderToScreen?null:n),e.autoClear=r}dispose(){this.hook(!1),this.g.dispose(),this.ray.dispose(),[...this.hist,...this.flt].forEach(e=>e.dispose()),this.cube.dispose(),[this.mTrace,this.mTemp,this.mDen,this.mComp].forEach(e=>e.dispose()),this.rays.dispose(),this.fsq.dispose()}};function fr(e){let t=e.getContext();return!!t.getExtension(`EXT_color_buffer_float`)&&t.getParameter(t.MAX_DRAW_BUFFERS)>=3&&t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)>=16}var $=e=>document.getElementById(e);async function pr(){let e=Me(),t=new URLSearchParams(location.search).has(`procedural`)?{models:{}}:await De(`./catalogue.yaml`,e=>Ce(e)),n=$(`c`),r=new Ie({canvas:n,antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:new URLSearchParams(location.search).has(`test`)});r.setPixelRatio(1),r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=1,r.toneMapping=6,r.toneMappingExposure=1;let i=new T,a=new Ve(66,1,.05,2e3),o=new Wt(i,r),s=e=>e.levels.flatMap(e=>(e.rooms??[]).filter(e=>e.type===`balcony`).map(t=>({...L(t),id:t.id,label:t.label??t.id,level:e.name,type:`balcony`,e:e.elevation??0}))),c=new Map;async function u(e){let n=Ce(await(await fetch(Te(e))).text()),a=new Ne,o=new _t(a),c=Et(n,o);Ot(n,o,c.fixtures);let l=new I;l.name=`world:`+e,l.add(o.build());let u=new ve(t,a);l.add(await u.build(n,c,c.fixtures));let d=new zt(c.doors,a);l.add(d.group),l.add(Ht(c.curtains));let f=new In(n,c,a);l.add(f.group);let p=new Nt(c.rooms,c.fixtures);return new URLSearchParams(location.search).has(`nopatch`)||p.patchScene(l),{id:e,house:n,mats:a,B:o,lv:c,fb:u,doors:d,lights:p,mirrors:new Bn(r,i,l),group:l,balconies:s(n),lift:f}}let d=e=>{let t=c.get(e);return t||(t=u(e),c.set(e,t),t.catch(()=>c.delete(e))),t},f=await d(e);i.add(f.group);let m=f.house,h=f.lv,g=f.fb;document.title=m.meta?.name??`House`,$(`hudName`).textContent=m.meta?.name??e,$(`editLink`).href=`./editor.html?layout=`+encodeURIComponent(e);let _=new URLSearchParams(location.search).has(`lineup`);if(_){let e=new I;i.add(e);let t=0;for(let n of g.types)await g.place({type:n,at:[3e4+t%6*2600,-3e4+Math.floor(t/6)*3200],facing:`south`,mount:1200},e,h.fixtures),t++}window.HOUSE={scene:i,camera:a,get lv(){return f.lv},get lights(){return f.lights.counts},get RL(){return f.lights},get mats(){return f.mats},renderer:r,get doors(){return f.doors},get furniture(){return f.fb.stats},tod:o};let v=new et(r,new q(1,1,{type:F,samples:4})),y=new tt(i,a);v.addPass(y);let b=new ht(i,a,1,1);b.output=ht.OUTPUT.Default,b.blendIntensity=.9,b.updateGtaoMaterial({radius:.35,distanceExponent:1.2,thickness:1,distanceFallOff:1,scale:1.1,samples:12,screenSpaceRadius:!1}),b.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,radiusExponent:1,rings:2,samples:12}),v.addPass(b);let x=new rt(new P(1,1),.3,.5,2.6);v.addPass(x),v.addPass(new at);let S={x:7350,y:-13e3,z:-120,vz:0,yaw:0,pitch:.06,fly:!1},C={},w={x:0,y:0},E=(e,t,n)=>{let r=-1e9;for(let i of f.B.floors)e>=i.x0&&e<=i.x1&&t>=i.y0&&t<=i.y1&&i.z1<=n+620&&i.z1>r&&(r=i.z1);return r},D=(e,t,n,r=f)=>{for(let i of r.B.solids)if(!(i.z1<=n+460||i.z0>=n+1750)&&e+230>i.x0&&e-230<i.x1&&t+230>i.y0&&t-230<i.y1)return!0;return!1},O=(e,t,n)=>{let r=0;for(let i of f.B.solids)i.z1<=n+460||i.z0>=n+1750||e+230>i.x0&&e-230<i.x1&&t+230>i.y0&&t-230<i.y1&&r++;return r},k=(e,t,n)=>f.lv.rooms.findIndex(r=>e>=r.x0&&e<=r.x1&&t>=r.y0&&t<=r.y1&&n>=r.e-120&&n<r.top);function A(e){let t=(C.ShiftLeft||C.ShiftRight?3200:1500)*e,n=w.x,r=w.y;(C.KeyW||C.ArrowUp)&&(r+=1),(C.KeyS||C.ArrowDown)&&--r,C.KeyA&&--n,C.KeyD&&(n+=1),C.ArrowLeft&&(S.yaw-=1.8*e),C.ArrowRight&&(S.yaw+=1.8*e);let i=Math.hypot(n,r);i>1&&(n/=i,r/=i);let a=(Math.sin(S.yaw)*r+Math.cos(S.yaw)*n)*t,o=(Math.cos(S.yaw)*r-Math.sin(S.yaw)*n)*t;if(S.fly){S.x+=a,S.y+=o,(C.KeyE||C.Space)&&(S.z+=t),C.KeyQ&&(S.z-=t);return}let s=O(S.x,S.y,S.z);(s&&O(S.x+a,S.y,S.z)<s||!D(S.x+a,S.y,S.z))&&(S.x+=a),s=O(S.x,S.y,S.z),(s&&O(S.x,S.y+o,S.z)<s||!D(S.x,S.y+o,S.z))&&(S.y+=o);let c=E(S.x,S.y,S.z);c>-1e8&&(c>=S.z-5?(S.z+=(c-S.z)*Math.min(1,e*14),S.vz=0):(S.vz+=9810*e,S.z=Math.max(c,S.z-S.vz*e),S.z<=c&&(S.vz=0)))}addEventListener(`keydown`,e=>{if(e.target?.tagName!==`INPUT`){if(C[e.code]=!0,e.code===`KeyF`&&(S.fly=!S.fly,$(`tFly`).checked=S.fly),e.code===`KeyT`&&!e.repeat&&ne(),e.code===`KeyL`){let e=$(`tLight`);e.checked=!e.checked}[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault()}}),addEventListener(`keyup`,e=>{C[e.code]=!1}),addEventListener(`blur`,()=>{for(let e in C)C[e]=!1});let ee=$(`tvBtn`),te=()=>{let e=f.fb.swivels[0];e&&(ee.textContent=`📺 Move TV · now `+e.label)},ne=()=>{f.fb.swivels.forEach(e=>e.next()),te()};ee.onclick=()=>{ne(),ee.blur()},te();let j=`ontouchstart`in window||navigator.maxTouchPoints>0;(j||matchMedia(`(pointer:coarse)`).matches)&&document.body.classList.add(`touch`),n.addEventListener(`click`,()=>{j||n.requestPointerLock?.()}),document.addEventListener(`mousemove`,e=>{document.pointerLockElement===n&&(S.yaw+=e.movementX*.0022,S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-e.movementY*.0022)))});let M=$(`joyBase`),re=$(`joyKnob`),N={on:!1,cal:!1,yaw:0,ty:0,tp:0,off:0},ae=e=>{S.yaw+=e,N.on&&(N.off+=e)},oe=e=>Math.atan2(Math.sin(e),Math.cos(e)),se=new p(0,0,1),ce=new ie,le=new l,ue=new l(-Math.SQRT1_2,0,0,Math.SQRT1_2),de=new l,fe=new p,pe=()=>screen.orientation?.angle??window.orientation??0;addEventListener(`deviceorientation`,e=>{if(!N.on||e.alpha==null||e.beta==null||e.gamma==null)return;let t=je.degToRad;ce.set(t(e.beta),t(e.alpha),-t(e.gamma),`YXZ`),le.setFromEuler(ce),le.multiply(ue),le.multiply(de.setFromAxisAngle(se,-t(pe()))),fe.set(0,0,-1).applyQuaternion(le),N.ty=Math.atan2(fe.x,-fe.z),N.tp=Math.asin(Math.max(-1,Math.min(1,fe.y))),N.cal||(N.cal=!0,N.yaw=N.ty,N.off=S.yaw-N.ty)});let R=$(`gyroBtn`),me=e=>{N.on=e,N.cal=!1,R.classList.toggle(`on`,e),R.textContent=e?`🧭 Gyro on`:`🧭 Gyro off`};R.onclick=async()=>{if(N.on){me(!1);return}let e=window.DeviceOrientationEvent;if(e?.requestPermission)try{if(await e.requestPermission()!==`granted`){R.textContent=`🧭 Permission denied`;return}}catch{R.textContent=`🧭 Not available`;return}else if(!e){R.textContent=`🧭 Not available`;return}me(!0),$(`touchHelp`).classList.add(`gone`)};let he=$(`menuBtn`),z=$(`panel`);he.onclick=()=>{z.classList.toggle(`open`),he.classList.toggle(`on`,z.classList.contains(`open`))};let ge={};n.addEventListener(`pointerdown`,e=>{(e.pointerType!==`mouse`||document.pointerLockElement!==n)&&(n.setPointerCapture(e.pointerId),$(`touchHelp`).classList.add(`gone`),e.clientX<innerWidth*.45&&e.pointerType!==`mouse`&&(M.style.left=e.clientX+`px`,M.style.top=e.clientY+`px`,re.style.transform=``,document.body.classList.add(`joyOn`)),ge[e.pointerId]={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,joy:e.clientX<innerWidth*.45&&e.pointerType!==`mouse`})}),n.addEventListener(`pointermove`,e=>{let t=ge[e.pointerId];if(t){if(t.joy){let n=(e.clientX-t.ox)/60,r=-(e.clientY-t.oy)/60,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),w.x=n,w.y=r,re.style.transform=`translate(${n*35}px,${-r*35}px)`}else ae((e.clientX-t.x)*.004),N.on||(S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-(e.clientY-t.y)*.004)));t.x=e.clientX,t.y=e.clientY}});let _e=e=>{ge[e.pointerId]?.joy&&(w.x=0,w.y=0,document.body.classList.remove(`joyOn`)),delete ge[e.pointerId]};n.addEventListener(`pointerup`,_e),n.addEventListener(`pointercancel`,_e);function V(e){let t=[],n=e.house.levels[0],r=n?.footprint?L(n.footprint):{x0:0,y0:0,x1:8e3,y1:8e3},i=(r.x0+r.x1)/2,a=e.house.site?.front;t.push({group:`Outside`,spots:[[`Street`,a?[a.driveway[1]-800,a.road_edge-5700,We(a,a.driveway[1]-800),332,.12]:[i,r.y0-12e3,-120,0,.06]],[`Front`,a?[a.driveway[0]+1400,a.road_edge-1800,We(a,a.driveway[0]+1400),345,.04]:[i,r.y0-3500,-120,0,.04]],[`Rear garden`,[i,r.y1+2500,-200,180,.05]]]});let o=Jn(e.house,[...e.lv.rooms,...e.balconies],(t,n,r)=>D(t,n,r,e));for(let n of e.house.levels){let r=[...e.lv.rooms,...e.balconies].filter(e=>e.level===n.name&&e.type!==`stair`);r.length&&t.push({group:n.name,spots:r.filter(e=>e.type!==`lift`||o.has(e.id)).map(e=>{let t=o.get(e.id);if(t)return[e.label,t];let n=e.y1-e.y0,r=e.x1-e.x0,a=n>2200?e.y0+Math.min(900,n*.3):(e.y0+e.y1)/2;return[e.label,[(e.x0+e.x1)/2,a,e.e,r>n*1.6?(e.x1-e.x0)/2+e.x0>i?270:90:0,-.05]]})})}return t}let H=new Rn(S,()=>!N.on),ye=e=>{H.cancel(),S.x=e[0],S.y=e[1],S.z=e[2],S.vz=0,S.yaw=e[3]*Math.PI/180,S.pitch=e[4]??0,N.off=S.yaw-N.yaw,f.doors.settle(B(e[0],e[1],e[2]+1600)),j&&z.classList.remove(`open`)},be=$(`tp`);function xe(){be.innerHTML=``;for(let e of V(f)){let t=document.createElement(`select`);t.className=`tpSel`;let n=document.createElement(`option`);n.value=``,n.textContent=e.group,n.disabled=!1,t.appendChild(n),e.spots.forEach((e,n)=>{let r=document.createElement(`option`);r.value=String(n),r.textContent=e[0],t.appendChild(r)}),t.onchange=()=>{let n=parseInt(t.value);isNaN(n)||ye(e.spots[n][1]),t.value=``,t.blur()},be.appendChild(t)}}xe(),$(`editBtn`).onclick=()=>{location.href=`./editor.html?layout=`+encodeURIComponent(f.id)};let U=$(`layoutSel`),Se=$(`switching`);ke().then(e=>{U.innerHTML=``;for(let t of e){let e=document.createElement(`option`);e.value=t.id,e.textContent=t.theme&&!t.name.toLowerCase().includes(t.theme.toLowerCase())?`${t.name} · ${t.theme}`:t.name,U.appendChild(e)}U.value=f.id;let t=e.map(e=>e.id).filter(e=>e!==f.id);(async()=>{for(let e of t)await new Promise(e=>setTimeout(e,2500)),await d(e).catch(()=>void 0)})()});async function W(e){if(e!==f.id){ze(!1),U.disabled=!0,Se.style.display=c.has(e)?`none`:`flex`;try{let t=await d(e);i.remove(f.group),f=t,i.add(f.group),r.shadowMap.needsUpdate=!0,te(),document.title=f.house.meta?.name??e,$(`hudName`).textContent=f.house.meta?.name??e,$(`editLink`).href=`./editor.html?layout=`+encodeURIComponent(e);let n=new URL(location.href);n.searchParams.set(`layout`,e),history.replaceState(null,``,n),xe()}catch(t){alert(`Could not load layout `+e+`: `+t.message),U.value=f.id}Se.style.display=`none`,U.disabled=!1}}U.onchange=()=>W(U.value),Dn(()=>{let e=B(S.x,S.y,S.z+1600),t=Math.cos(S.pitch),n=new p(e.x+Math.sin(S.yaw)*t,e.y+Math.sin(S.pitch),e.z-Math.cos(S.yaw)*t);return{group:f.group,fixtures:f.lv.fixtures,eye:e,target:n,fov:a.fov,sunDir:o.sky.material.uniforms.sunPosition.value.clone(),day:o.day,hour:parseFloat(G.value),lights:K.room}});let we=e=>{let t=Math.floor(e),n=Math.round((e-t)*60);return`${t<10?`0`:``}${t}:${n<10?`0`:``}${n}`},Ee=0,Oe=(e,t=!1)=>{o.set(e,!1),$(`timeV`).textContent=we(e),clearTimeout(Ee),t?o.updateEnv():Ee=window.setTimeout(()=>o.updateEnv(),120)},G=$(`time`);G.oninput=()=>Oe(parseFloat(G.value)),Oe(parseFloat(new URLSearchParams(location.search).get(`t`)??G.value),!0);let K={room:!0,ext:!0,furn:!0};$(`tLight`).onchange=e=>{K.room=e.target.checked},$(`tExt`).onchange=e=>{K.ext=e.target.checked},$(`tFurn`).onchange=e=>{K.furn=e.target.checked,K.furn||ze(!1)},$(`tFly`).onchange=e=>{S.fly=e.target.checked},$(`tShadow`).onchange=e=>{r.shadowMap.enabled=o.sun.castShadow=e.target.checked,r.shadowMap.needsUpdate=!0,i.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(e=>e.needsUpdate=!0)})},$(`tBloom`).onchange=e=>{Ke=e.target.checked},$(`tAO`).onchange=e=>{Ae=e.target.checked,b.enabled=Ae&&!J};let Ae=!j;b.enabled=Ae;let Pe=e=>{let t=e===`hi`?Math.min(devicePixelRatio,2):e===`lo`?1:Math.min(devicePixelRatio,1.5);r.setPixelRatio(t),v.setPixelRatio(t),v.setSize(n.clientWidth,n.clientHeight),b.setSize(n.clientWidth*t,n.clientHeight*t),x.resolution.set(n.clientWidth*t*.5,n.clientHeight*t*.5)};$(`q`).onchange=e=>Pe(e.target.value),Pe(`mid`);let J=null,Fe=!1,Le=$(`ultraBtn`),Re=e=>{Le.textContent=`✨ `+e,Le.classList.toggle(`on`,!!J)};function ze(e){if(!e){J&&(f.lights.setUltra(!1),v.removePass(J),J.dispose(),J=null,y.enabled=!0,b.enabled=Ae),Fe||Re(`Ultra off`);return}if(J||Fe)return;Fe=!0,Le.disabled=!0;let t=f;(async()=>{if(!fr(r))throw Error(`this browser lacks the graphics features`);K.furn||(K.furn=!0,$(`tFurn`).checked=!0);let e=await Qn(t.group,new Set([t.doors.group,...t.fb.swivels.map(e=>e.group)]),e=>Re(`Preparing… `+e)),s=new dr(r,i,a,e,t.lights,o,j);Re(`Preparing… shaders`);try{await s.warm()}catch(e){throw s.dispose(),e}f!==t||!K.furn?s.dispose():(t.lights.setUltra(!0),s.hook(!0),v.insertPass(s,0),s.setSize(n.clientWidth*r.getPixelRatio(),n.clientHeight*r.getPixelRatio()),y.enabled=!1,b.enabled=!1,J=s)})().then(()=>{Fe=!1,Re(J?`Ultra on`:`Ultra off`)},e=>{console.error(e),Fe=!1,Re(`Ultra not available`)}).finally(()=>{Le.disabled=!1})}Le.onclick=()=>{ze(!J),Le.blur()},addEventListener(`keydown`,e=>{e.code===`KeyU`&&!e.repeat&&e.target?.tagName!==`INPUT`&&ze(!J)}),new URLSearchParams(location.search).has(`ultra`)&&ze(!0),Object.defineProperty(window.HOUSE,"ultra",{get:()=>J});let Be=new An($(`hud`)),He=()=>f.balconies.find(e=>S.x>=e.x0&&S.x<=e.x1&&S.y>=e.y0&&S.y<=e.y1&&Math.abs(S.z-e.e)<=600)??null,Ue=performance.now(),Ge=.9,Ke=!0;function qe(){let e=n.clientWidth,t=n.clientHeight;n.width!==Math.round(e*r.getPixelRatio())&&(r.setSize(e,t,!1),v.setSize(e,t),b.setSize(e*r.getPixelRatio(),t*r.getPixelRatio()),a.aspect=e/t,a.updateProjectionMatrix())}function Je(e){let t=Math.min(.12,(e-Ue)/1e3);Ue=e,N.on&&N.cal&&(N.yaw+=oe(N.ty-N.yaw)*Math.min(1,t*22),S.yaw=N.yaw+N.off,S.pitch+=(Math.max(-1.45,Math.min(1.45,N.tp))-S.pitch)*Math.min(1,t*22)),H.riding||A(t),H.update(t,f.lift,f.doors,f.lv.rooms[k(S.x,S.y,S.z)]??null),qe();let n=B(S.x,S.y,S.z+1600+H.bob),i=Math.cos(S.pitch);a.position.copy(n),a.lookAt(n.x+Math.sin(S.yaw)*i,n.y+Math.sin(S.pitch),n.z-Math.cos(S.yaw)*i);let s=k(S.x,S.y,S.z),c=s>=0?f.lv.rooms[s]:null,l=c??He();$(`room`).textContent=l?`${l.level} · ${l.label}`:S.y<-5200?`Street`:`Outside`,Be.enter(f.id,l);let u=1-o.day;Ge+=((c?.95:.95+.5*u)-Ge)*Math.min(1,t*2.5),r.toneMappingExposure=Ge,f.doors.update(t,a.position),f.fb.tick(e/1e3,t)&&(r.shadowMap.needsUpdate=!0),ee.style.display=f.fb.swivels.length?``:`none`,f.group.getObjectByName(`furniture`).visible=K.furn,f.lights.update(K.room,K.ext?u:0);{let e=Math.max(+!!K.room,K.ext?u:0,.08);f.mats.emissive.color.setRGB(4*e,3.6*e,2.8*e)}{let e=f.mats.get(`glass`),t=c?0:K.room?u:0;e.emissive.setRGB(1,.74,.46),e.emissiveIntensity=.8*t,e.opacity=.22+.38*t}x.enabled=Ke&&u>.2,x.threshold=2.6,x.strength=.3,f.mirrors.frame(a,K.furn&&!J,()=>v.render(t)),window.WALK_TEST||requestAnimationFrame(Je)}if(_)ye([36500,-41e3,1200,0,-.12]),S.fly=!0;else if(new URLSearchParams(location.search).has(`at`))ye(new URLSearchParams(location.search).get(`at`).split(`,`).map(Number));else{let e=V(f).flatMap(e=>e.spots);ye(e[Math.min(e.length-1,parseInt(new URLSearchParams(location.search).get(`tp`)??`0`)||0)][1])}if(window.APP={teleport:ye,setTime:Oe,frame:()=>Je(performance.now()),st:S},$(`load`).style.display=`none`,new URLSearchParams(location.search).has(`test`)){window.WALK_TEST=!0,await new Promise(e=>setTimeout(e,1200));for(let e=0;e<8;e++)Je(performance.now()+e*60);{let e=document.createElement(`pre`);e.id=`shot`,e.style.display=`none`,e.textContent=n.toDataURL(`image/png`),document.body.appendChild(e)}document.title=`READY `+JSON.stringify({calls:r.info.render.calls,tris:r.info.render.triangles,geos:r.info.memory.geometries,tex:r.info.memory.textures})}else requestAnimationFrame(Je)}pr().catch(e=>{$(`load`).textContent=`Failed to start: `+(e?.message??e),console.error(e)});