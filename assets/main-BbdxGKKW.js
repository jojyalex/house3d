import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as d,H as f,I as p,J as m,L as h,M as g,Mt as _,N as v,Nt as y,O as b,Ot as x,P as S,Pt as C,Q as w,R as T,S as E,St as D,T as O,Tt as k,U as ee,V as A,X as j,Y as M,Z as N,_ as te,_t as P,at as ne,c as F,ct as re,d as ie,dt as I,et as ae,f as oe,ft as se,g as ce,gt as le,h as ue,ht as de,i as fe,it as pe,j as L,jt as R,k as me,kt as z,l as B,lt as he,m as V,mt as ge,n as _e,nt as ve,o as ye,ot as be,p as xe,pt as Se,r as Ce,rt as H,s as we,st as Te,t as Ee,u as U,v as W,w as G,wt as De,x as Oe,y as K,yt as q,z as ke}from"./layouts-Dz3e1iIz.js";var J={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Y=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Ae=new re(-1,1,1,-1,0,1),je=new class extends c{constructor(){super(),this.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new T([0,2,0,0,2,0],2))}},Me=class{constructor(t){this._mesh=new e(je,t)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ae)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ne=class extends Y{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof a?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=x.clone(e.uniforms),this.material=new a({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Me(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Pe=class extends Y{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Fe=class extends Y{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ie=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new C(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ne(J),this.copyPass.material.blending=0,this.timer=new s}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Pe!==void 0&&(r instanceof Pe?n=!0:r instanceof Fe&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Le=class extends Y{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new b}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Re={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new b(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},ze=class e extends Y{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new b(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new C(i,o,{type:A,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new C(i,o,{type:A,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new C(i,o,{type:A,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),o=Math.round(o/2)}let s=Re;this.highPassUniforms=x.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new a({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=x.clone(J.uniforms),this.blendMaterial=new a({uniforms:this.copyUniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new b,this._oldClearAlpha=1,this._basic=new ae,this._fsQuad=new Me(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new a({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new a({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ze.BlurDirectionX=new R(1,0),ze.BlurDirectionY=new R(0,1);var Be={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ve=class extends Y{constructor(){super(),this.isOutputPass=!0,this.uniforms=x.clone(Be.uniforms),this.material=new P({name:Be.name,uniforms:this.uniforms,vertexShader:Be.vertexShader,fragmentShader:Be.fragmentShader}),this._fsQuad=new Me(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},He={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new R},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new w},cameraProjectionMatrixInverse:{value:new w},cameraWorldMatrix:{value:new w},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new _(-1,-1,-1)},sceneBoxMax:{value:new _(1,1,1)}},vertexShader:`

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
		}`},Ue={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},We={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Ge(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ke(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new _(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new g(i,t,t);return a.wrapS=q,a.wrapT=q,a.needsUpdate=!0,a}function Ke(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var qe={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Je(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new R},cameraProjectionMatrixInverse:{value:new w},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Je(e,t,n){let r=Ye(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Ye(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new _(Math.cos(a),Math.sin(a),o))}return r}var Xe=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,A=g-1+3*d,j=_-1+3*d,M=v-1+3*d,N=c&255,te=l&255,P=u&255,ne=this.perm[N+this.perm[te+this.perm[P]]]%12,F=this.perm[N+y+this.perm[te+b+this.perm[P+x]]]%12,re=this.perm[N+S+this.perm[te+C+this.perm[P+w]]]%12,ie=this.perm[N+1+this.perm[te+1+this.perm[P+1]]]%12,I=.6-g*g-_*_-v*v;I<0?r=0:(I*=I,r=I*I*this._dot3(this.grad3[ne],g,_,v));let ae=.6-T*T-E*E-D*D;ae<0?i=0:(ae*=ae,i=ae*ae*this._dot3(this.grad3[F],T,E,D));let oe=.6-O*O-k*k-ee*ee;oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[re],O,k,ee));let se=.6-A*A-j*j-M*M;return se<0?o=0:(se*=se,o=se*se*this._dot3(this.grad3[ie],A,j,M)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,A=w>D?4:0,j=T>D?2:0,M=+(E>D),N=O+k+ee+A+j+M,te=+(a[N][0]>=3),P=+(a[N][1]>=3),ne=+(a[N][2]>=3),F=+(a[N][3]>=3),re=+(a[N][0]>=2),ie=+(a[N][1]>=2),I=+(a[N][2]>=2),ae=+(a[N][3]>=2),oe=+(a[N][0]>=1),se=+(a[N][1]>=1),ce=+(a[N][2]>=1),le=+(a[N][3]>=1),ue=w-te+c,de=T-P+c,fe=E-ne+c,pe=D-F+c,L=w-re+2*c,R=T-ie+2*c,me=E-I+2*c,z=D-ae+2*c,B=w-oe+3*c,he=T-se+3*c,V=E-ce+3*c,ge=D-le+3*c,_e=w-1+4*c,ve=T-1+4*c,ye=E-1+4*c,be=D-1+4*c,xe=h&255,Se=g&255,Ce=_&255,H=v&255,we=o[xe+o[Se+o[Ce+o[H]]]]%32,Te=o[xe+te+o[Se+P+o[Ce+ne+o[H+F]]]]%32,Ee=o[xe+re+o[Se+ie+o[Ce+I+o[H+ae]]]]%32,U=o[xe+oe+o[Se+se+o[Ce+ce+o[H+le]]]]%32,W=o[xe+1+o[Se+1+o[Ce+1+o[H+1]]]]%32,G=.6-w*w-T*T-E*E-D*D;G<0?l=0:(G*=G,l=G*G*this._dot4(i[we],w,T,E,D));let De=.6-ue*ue-de*de-fe*fe-pe*pe;De<0?u=0:(De*=De,u=De*De*this._dot4(i[Te],ue,de,fe,pe));let Oe=.6-L*L-R*R-me*me-z*z;Oe<0?d=0:(Oe*=Oe,d=Oe*Oe*this._dot4(i[Ee],L,R,me,z));let K=.6-B*B-he*he-V*V-ge*ge;K<0?f=0:(K*=K,f=K*K*this._dot4(i[U],B,he,V,ge));let q=.6-_e*_e-ve*ve-ye*ye-be*be;return q<0?p=0:(q*=q,p=q*q*this._dot4(i[W],_e,ve,ye,be)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Ze=class e extends Y{constructor(e,t,n=512,r=512,i,o,s){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ge(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new C(this.width,this.height,{type:A,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new a({defines:Object.assign({},He.defines),uniforms:x.clone(He.uniforms),vertexShader:He.vertexShader,fragmentShader:He.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ve,this.normalMaterial.blending=0,this.pdMaterial=new a({defines:Object.assign({},qe.defines),uniforms:x.clone(qe.uniforms),vertexShader:qe.vertexShader,fragmentShader:qe.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new a({defines:Object.assign({},Ue.defines),uniforms:x.clone(Ue.uniforms),vertexShader:Ue.vertexShader,fragmentShader:Ue.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new a({uniforms:x.clone(J.uniforms),vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new a({uniforms:x.clone(We.uniforms),vertexShader:We.vertexShader,fragmentShader:We.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Me(null),this._originalClearColor=new b,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),s!==void 0&&this.updatePdMaterial(s)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new S;e.format=v,e.type=n,this.normalRenderTarget=new C(this.width,this.height,{minFilter:ne,magFilter:ne,type:A,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let r=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Je(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Xe,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new g(r,e,e,le,z);return i.wrapS=q,i.wrapT=q,i.needsUpdate=!0,i}};Ze.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Qe=new Set([`plaster`,`glass`,`door`,`darktimber`,`frame`,`stone`,`timber`,`balustrade`,`metal`]),$e=class{mats;solids=[];floors=[];geos=new Map;castShadow=new Set([`glass`,`canopy`,`balustrade`]);constructor(e){this.mats=e}box(e,t,n,r,i,a,o,s){let c=s??(Qe.has(o)?`solid`:o.startsWith(`floor:`)||o===`paver`?`floor`:`none`);c!==`none`&&(c===`solid`?this.solids:this.floors).push({x0:Math.min(e,n),x1:Math.max(e,n),y0:Math.min(t,r),y1:Math.max(t,r),z0:Math.min(i,a),z1:Math.max(i,a)});let l=Math.min(e,n),u=Math.max(e,n),d=Math.min(t,r),f=Math.max(t,r),p=Math.min(i,a),m=Math.max(i,a),h=(u-l)*B,g=(m-p)*B,_=(f-d)*B;if(h<=0||g<=0||_<=0)return;let v=new G(h,g,_),y=v.getAttribute(`uv`),b=[[_,g],[_,g],[h,_],[h,_],[h,g],[h,g]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;y.setXY(n,y.getX(n)*b[e][0],y.getY(n)*b[e][1])}v.translate((l+u)/2*B,(p+m)/2*B,-(d+f)/2*B),this.add(o,v)}prism(e,t,n,r,i){let a=new h(new De(r.map(e=>new R(e[0]*B,e[1]*B))),{depth:(n-t)*B,bevelEnabled:!1});e===`y`?(a.rotateY(Math.PI/2),a.translate(t*B,0,0)):a.translate(0,0,-n*B),this.add(i,a)}cyl(e,t,n,r,i,a,o=20){let s=new L(n*B,n*B,(i-r)*B,o);s.translate(e*B,(r+i)/2*B,-t*B),this.add(a,s)}sphere(e,t,n,r,i,a=1){let o=new k(r*B,14,10);o.scale(1,a,1),o.translate(e*B,n*B,-t*B),this.add(i,o)}add(e,t){let n=t.index?t.toNonIndexed():t;for(let e of Object.keys(n.attributes))[`position`,`normal`,`uv`].includes(e)||n.deleteAttribute(e);this.geos.has(e)||this.geos.set(e,[]),this.geos.get(e).push(n)}build(){let t=new r;for(let[n,r]of this.geos){let i=ce(r,!1);if(!i)continue;let a=new e(i,this.mats.get(n)),o=this.mats.get(n).transparent;a.castShadow=n!==`emissive`&&!o,a.receiveShadow=n!==`emissive`,a.name=`batch:`+n,t.add(a)}return t}},et=new b(1,1,1),tt=new b(1,.9,.78),nt=new b(.95,.97,1),rt=new b(1,.92,.75),it=new b(1,.88,.7),at=new Set([`balcony`,`steps`,`veranda`,`porch`]),ot=new _(0,-1,0),st=new _(0,1,0);function ct(e,t){let n=e.defaults??{},r=n.wall_thickness??{},i=r.external??230,a=r.internal??115,o=n.slab_thickness??150,s=n.floor_to_floor??3e3,c=n.wall_paint?`paint:`+n.wall_paint:void 0,l=[],u=[],d=[],f=[],p={},m={},h=e.levels,g={};h.forEach(e=>{g[e.id]=e,m[e.id]=e.elevation??0});let v=(e,t,n)=>{let r=-1,i=-1e9;return d.forEach((a,o)=>{e>=a.x0-1&&e<=a.x1+1&&t>=a.y0-1&&t<=a.y1+1&&a.e<=n+50&&a.e>i&&(i=a.e,r=o)}),r},y=e=>{let t=e.ext?-1:e.room??v(e.a[0],e.a[1],e.a[2]);if(!e.ext&&t<0)return;let n=U(e.a[0],e.a[1],e.a[2]);f.push({a:n,b:e.b?U(e.b[0],e.b[1],e.b[2]):n.clone(),dir:(e.dir??ot).clone().normalize(),cin:e.cin??.9,cout:e.cout??.4,I:e.I,rad:e.rad??4.5,col:e.col??et,ext:!!e.ext,room:t})},b=new Map;return h.forEach(e=>(e.stairs??[]).forEach(t=>{let n=g[t.to],r=g[t.from??e.id]?.elevation??e.elevation??0,i=n?.elevation??r+s,a=F(t,r,i).hole;(b.get(t.to)??b.set(t.to,[]).get(t.to)).push(a)})),h.forEach((e,n)=>{let r=e.elevation??0,f=e.height??s,m=r+f-o,v=e.footprint?V(e.footprint):null,x=e.rooms??[],S=h[n+1]?.rooms??[],C={};x.forEach(e=>{C[e.id]=e});let w=b.get(e.id)??[],T={},E=(e.stairs??[]).map(e=>({s:e,toE:g[e.to]?g[e.to].elevation??0:r+f})),D=(e,t)=>{for(let n of E){let i=we(n.s,r,n.toE,e,t);if(i)return i}return null},O=new Set,k=(e,t,n,r,i)=>{let a=(e?`h`:`v`)+t;(T[a]??={hor:e,c:t,segs:[]}).segs.push({a:Math.min(n,r),b:Math.max(n,r),t:i})},ee=x.filter(e=>!at.has(e.type??``)),A=d.length;x.forEach(n=>{let s=V(n),c=n.type??`default`,l=n.color??W[c]??W.default;if(oe(s,[...w,...x.filter(e=>e.within===n.id).map(V)]).forEach(e=>{let i=r-(n.drop??0);t.box(e.x0,e.y0,e.x1,e.y1,i-o,i-12,`ceiling`);let a=n.floor_inlay;if(t.box(e.x0,e.y0,e.x1,e.y1,i-12,i,a?a.border:`floor:`+l,`floor`),a){let[n,r,o,c]=a.margin;t.box(Math.max(e.x0,s.x0+n),Math.max(e.y0,s.y0+r),Math.min(e.x1,s.x1-o),Math.min(e.y1,s.y1-c),i,i+1.5,a.field)}}),c===`balcony`){let e=1050,i=n.railing===`slats`,a=i?`timber`:`balustrade`;[[`h`,s.y0,s.x0,s.x1,1],[`h`,s.y1,s.x0,s.x1,-1],[`v`,s.x0,s.y0,s.y1,1],[`v`,s.x1,s.y0,s.y1,-1]].forEach(n=>{let o=[];ee.forEach(e=>{let t=V(e);n[0]===`h`?(Math.abs(t.y0-n[1])<2||Math.abs(t.y1-n[1])<2)&&o.push([t.x0,t.x1]):(Math.abs(t.x0-n[1])<2||Math.abs(t.x1-n[1])<2)&&o.push([t.y0,t.y1])}),ue(n[2],n[3],o).forEach(o=>{if(n[0]===`h`){let s=n[4]>0?n[1]:n[1]-80;t.box(o[0],s,o[1],s+80,r,r+e,a),i||t.box(o[0],s-10,o[1],s+80+10,r+e,r+e+50,`darktimber`)}else{let s=n[4]>0?n[1]:n[1]-80;t.box(s,o[0],s+80,o[1],r,r+e,a),i||t.box(s-10,o[0],s+80+10,o[1],r+e,r+e+50,`darktimber`)}})})}if((c===`veranda`||c===`porch`)&&[[s.x0,s.y0],[s.x1-230,s.y0],[s.x0,s.y1-230],[s.x1-230,s.y1-230]].forEach(e=>t.box(e[0],e[1],e[0]+230,e[1]+230,r,m,`plaster`)),!at.has(c)){let t=n.within?C[n.within]:void 0,o=t?V(t):null;n.walls!==!1&&[[!0,s.y0,s.x0,s.x1],[!0,s.y1,s.x0,s.x1],[!1,s.x0,s.y0,s.y1],[!1,s.x1,s.y0,s.y1]].forEach(e=>{if(o&&(e[0]?e[1]===o.y0||e[1]===o.y1:e[1]===o.x0||e[1]===o.x1))return;n.under_stairs&&O.add((e[0]?`h`:`v`)+e[1]);let t=!1;v&&(t=e[0]?e[1]===v.y0||e[1]===v.y1:e[1]===v.x0||e[1]===v.x1),k(e[0],e[1],e[2],e[3],t?i:a)}),d.push({id:n.id,label:n.label&&n.label!==`unreadable`?n.label:n.id,level:e.name,type:c,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,e:r,top:n.under_stairs?r+2e3:m}),p[n.id]=U((s.x0+s.x1)/2,(s.y0+s.y1)/2,r)}if(c===`steps`){let i=0;if(S.forEach(e=>{e.type!==`steps`&&(i+=xe(s,V(e)))}),i>.5*(s.x1-s.x0)*(s.y1-s.y0)){d.push({id:n.id,label:n.label??n.id,level:e.name,type:c,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,e:r-(n.drop??0),top:m});let i=(s.x0+s.x1)/2,a=(s.y0+s.y1)/2;t.box(i-110,a-110,i+110,a+110,m-25,m,`emissive`),y({a:[i,a,m-60],I:1,rad:4,cin:.85,cout:.3,room:d.length-1})}}if(c!==`balcony`&&c!==`steps`){let e=0;S.forEach(t=>{t.type!==`steps`&&(e+=xe(s,V(t)))}),e<.5*(s.x1-s.x0)*(s.y1-s.y0)&&t.box(s.x0-100,s.y0-100,s.x1+100,s.y1+100,m,r+f,`roof`,`floor`)}});let j={};(e.openings??[]).forEach(e=>{let t=C[e.room];if(!t)return;let n=V(t),i=e.side??`south`,a=e.offset??0,o=e.width??900,s=i===`south`||i===`north`,c=s?i===`south`?n.y0:n.y1:i===`west`?n.x0:n.x1,l=s?n.x0+a:n.y0+a,u=e.type===`window`,d=r+(u?e.sill??900:0),f=d+(e.height??(u?1200:2100)),p=(s?`h`:`v`)+c;(j[p]??=[]).push({a:l,b:l+o,zb:d,zt:f,win:u,leaf:!u&&e.leaf!==!1&&e.leaf!==`closed`&&e.leaf!==`slide`&&e.leaf!==`lift`,slide:!u&&e.leaf===`slide`,closed:e.leaf===`closed`,lift:e.leaf===`lift`,col:e.color,inward:i===`south`||i===`west`?1:-1,curtain:e.curtain!==!1,cloth:typeof e.curtain==`string`?e.curtain:void 0,frame:e.frame,trim:e.trim,frosted:e.glass===`frosted`,style:e.style,lining:e.lining,sash:e.sash,blind:e.blind,architrave:e.architrave,sheer:e.sheer,drape:e.drape,rod:e.rod,short:e.curtain_drop===`sill`,panes:e.panes,exhaust:e.exhaust,fan:e.fan,hinge:e.hinge,open:e.open,grille:e.grille})});let M=(e,n,r,i,a,o)=>{let s=o/2;if(!(r-n<1||a-i<1)){if(O.has((e.hor?`h`:`v`)+e.c)){let o=t=>Math.min(a,(e.hor?D(t,e.c):D(e.c,t))?.under??a),l=[],u=Math.max(1,Math.ceil((r-n)/45));for(let e=u;e>=0;e--){let t=n+(r-n)*e/u;l.push([t,Math.max(i+1,o(t)+2)])}t.prism(e.hor?`x`:`y`,e.c-s,e.c+s,[[n,i],[r,i],...l],c??`plaster`);for(let n=1;n<l.length;n++){let r=l[n][0],a=l[n-1][0],o=Math.max(l[n][1],l[n-1][1]);t.solids.push(e.hor?{x0:r,x1:a,y0:e.c-s,y1:e.c+s,z0:i,z1:o}:{x0:e.c-s,x1:e.c+s,y0:r,y1:a,z0:i,z1:o})}}else e.hor?t.box(n,e.c-s,r,e.c+s,i,a,`plaster`):t.box(e.c-s,n,e.c+s,r,i,a,`plaster`)}},N=(e,n,r,i,a,o,s,c)=>{e.hor?t.box(n,e.c+i,r,e.c+a,o,s,c):t.box(e.c+i,n,e.c+a,r,o,s,c)};Object.keys(T).forEach(e=>{let t=T[e],n=t.segs.sort((e,t)=>e.a-t.a),i=[];n.forEach(e=>{let t=i[i.length-1];t&&e.a<=t.b+1?(t.b=Math.max(t.b,e.b),t.t=Math.max(t.t,e.t)):i.push({...e})});let a=(j[e]??[]).slice().sort((e,t)=>e.a-t.a);i.forEach(e=>{let n=e.t,i=n/2,o=e.b+i,s=e.a-i;a.forEach(a=>{if(a.b<=e.a||a.a>=e.b)return;let o=Math.max(a.a,e.a),c=Math.min(a.b,e.b);if(o>s&&M(t,s,o,r,m,n),a.zb>r&&M(t,o,c,r,a.zb,n),a.zt<m&&M(t,o,c,a.zt,m,n),a.win&&a.lining){let e=a.inward,n=e>0?-i-15:-i-60,r=e>0?i+60:i+15,s=a.frame??`frame`,l=s===`teak`?`teak_h`:s,u=e*(i-10);N(t,o-4,c+4,n,r,a.zb-4,a.zb+35,l),N(t,o-4,c+4,n,r,a.zt-35,a.zt+4,l),N(t,o-4,o+35,n,r,a.zb+35,a.zt-35,s),N(t,c-35,c+4,n,r,a.zb+35,a.zt-35,s),N(t,o+35,c-35,u-4,u+4,a.zb+35,a.zt-35,`glass`)}else if(a.win){N(t,o,c,-8,8,a.zb,a.zt,a.frosted?`frosted`:`glass`);let e=a.frame??`frame`;a.trim&&(N(t,o-60,o+4,-i-15,i+15,a.zb,a.zt+60,a.trim),N(t,c-4,c+60,-i-15,i+15,a.zb,a.zt+60,a.trim),N(t,o+4,c-4,-i-15,i+15,a.zt-4,a.zt+60,a.trim===`teak`?`teak_h`:a.trim));let n=a.sash?70:55,s=a.sash&&e===`teak`?`teak_h`:e;if(a.sash){let e=a.zb+(a.zt-a.zb)*.47;N(t,o+n,c-n,-35,35,e-50,e+50,s)}if(a.blind===`zebra`){let e=a.inward,n=(n,r,i,a,s)=>N(t,o+12,c-12,Math.min(e*i,e*a),Math.max(e*i,e*a),n,r,s);n(a.zt-80,a.zt-5,45,110,`#e4ddcf`);for(let e=a.zt-80;e>a.zb+40;e-=125)n(Math.max(a.zb+25,e-80),e,62,65,`#e4ddcf`)}if(N(t,o,c,-35,35,a.zb,a.zb+n,s),N(t,o,c,-35,35,a.zt-n,a.zt,s),N(t,o,o+n,-35,35,a.zb,a.zt,e),N(t,c-n,c,-35,35,a.zb,a.zt,e),a.panes){let r=a.panes,i=.7,s=(c-o)/(a.exhaust?r-1+i:r),l=a.exhaust===`start`?o-.30000000000000004*s:o;for(let i=1;i<r;i++){let r=l+i*s;N(t,r-n/2,r+n/2,-35,35,a.zb,a.zt,e)}if(a.exhaust){let r=a.exhaust===`start`?o+n:c-i*s+n/2,l=a.exhaust===`start`?o+i*s-n/2:c-n,u=a.zb+n,d=a.zt-n,f=a.fan===`next`?a.exhaust===`start`?l+n/2+s/2:r-n/2-s/2:(r+l)/2,p=u+125;N(t,r,l,-43,43,u,u+28,e),N(t,r,l,-43,43,d-28,d,e),N(t,r,r+28,-43,43,u+28,d-28,e),N(t,l-28,l,-43,43,u+28,d-28,e),N(t,f-80,f+80,-26,26,p-80,p+80,`#8d8f92`),N(t,f-58,f+58,-30,30,p-58,p+58,`#3c3e42`);for(let e of[-36,0,36])N(t,f-58,f+58,-33,33,p+e-5,p+e+5,`#8d8f92`)}}else if(c-o>1100){let r=(o+c)/2;N(t,r-n/2,r+n/2,-35,35,a.zb,a.zt,e)}if(a.architrave){let e=a.inward,n=a.architrave,r=n===`teak`?`teak_h`:n,s=(n,r,i,a,o,s,c)=>N(t,n,r,Math.min(e*i,e*a),Math.max(e*i,e*a),o,s,c);for(let[e,t,n,l]of[[a.zt,a.zt+70,a.zt+70-16,a.zt+70],[a.zb-70,a.zb,a.zb-70,a.zb-70+16]])s(o-70,c+70,i-4,i+18,e,t,r),s(o-70,c+70,i+18,i+28,n,l,r);for(let[e,t,r,l]of[[o-70,o,o-70,o-70+16],[c,c+70,c+70-16,c+70]])s(e,t,i-4,i+18,a.zb,a.zt,n),s(r,l,i+18,i+28,a.zb-70+16,a.zt+70-16,n);s(o-4,c+4,35,i+14,a.zt-10,a.zt+4,r),s(o-4,c+4,35,i+14,a.zb-4,a.zb+10,r),s(o-4,o+10,35,i+14,a.zb+10,a.zt-10,n),s(c-10,c+4,35,i+14,a.zb+10,a.zt-10,n),s(o-20,c+20,-i-40,0,a.zb-30,a.zb,`sill`)}else a.sash||N(t,o-20,c+20,-i-40,i+40,a.zb-30,a.zb,`sill`);a.blind===`roman`&&u.push({roman:!0,hor:t.hor,c:t.c,a:o,b:c,zb:a.zb,zt:a.zt,e:r,hw:i,inward:a.inward}),a.curtain&&u.push({cloth:a.cloth,drape:a.drape,rod:a.rod,sheer:a.sheer,short:a.short,hor:t.hor,c:t.c,a:o,b:c,zb:a.zb,zt:a.zt,e:r,hw:i,inward:a.inward})}else{let e=a.frame??`darktimber`;if((a.leaf||a.closed||a.slide||a.lift)&&(N(t,o-60,o+4,-i-15,i+15,r,a.zt+60,e),N(t,c-4,c+60,-i-15,i+15,r,a.zt+60,e),N(t,o-60,c+60,-i-15,i+15,a.zt-4,a.zt+60,e)),a.frame&&!a.leaf&&!a.closed&&!a.slide&&!a.lift){let n=a.inward,s=n>0?-i-15:-i-115,l=n>0?i+115:i+15;N(t,o-45,o+4,s,l,r,a.zt+45,e),N(t,c-4,c+45,s,l,r,a.zt+45,e),N(t,o+4,c-4,s,l,a.zt-4,a.zt+45,e===`teak`?`teak_h`:e)}if(a.closed&&N(t,o,c,-22,22,r,a.zt,a.col??`metal`),a.lift&&l.push({kind:`lift`,col:a.col,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.grille){let e=-a.inward*(i-14),n=Math.round((c-o)/115),s=Math.round((a.zt-r)/155),l=`#2b2b2d`;for(let i=0;i<=n;i++){let s=o+10+(c-o-20)*i/n;N(t,s-5,s+5,e-5,e+5,r+10,a.zt-6,l)}for(let n=0;n<=s;n++){let i=r+16+(a.zt-r-28)*n/s;N(t,o+5,c-5,e-4,e+4,i-5,i+5,l)}}a.leaf&&l.push({kind:`leaf`,col:a.col,hinge:a.hinge,open:a.open,style:a.style,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.slide&&(l.push({kind:`slide`,hor:t.hor,c:t.c,a:o,b:c,e:r,zt:a.zt,hw:i,inward:a.inward}),a.curtain&&u.push({cloth:a.cloth,drape:a.drape,rod:a.rod,sheer:a.sheer,door:!0,hor:t.hor,c:t.c,a:o,b:c,zb:r,zt:a.zt,e:r,hw:i,inward:a.inward}))}s=Math.max(s,c)}),o>s&&M(t,s,o,r,m,n)})}),(e.walls??[]).forEach(e=>{let n=(e.thickness??a)/2,i=r+(e.base??0);t.box(Math.min(e.from[0],e.to[0])-n,Math.min(e.from[1],e.to[1])-n,Math.max(e.from[0],e.to[0])+n,Math.max(e.from[1],e.to[1])+n,i,i+(e.height??m-r),e.finish??`plaster`)});let te=e=>{let t=e.wall_finish??{};return[`south`,`north`,`west`,`east`].flatMap(n=>t[n]?[[n,t[n]]]:c&&!at.has(e.type??`default`)&&!e.within&&e.walls!==!1?[[n,c]]:[])};x.forEach(e=>te(e).forEach(([n,o])=>{let s=V(e),l=n===`south`||n===`north`,u=n===`south`?s.y0:n===`north`?s.y1:n===`west`?s.x0:s.x1,d=n===`south`||n===`west`?1:-1,f=(v&&(l?u===v.y0||u===v.y1:u===v.x0||u===v.x1)?i:a)/2,p=(e,n,r,i,a,o)=>{n-e>1&&i-r>1&&t.prism(l?`x`:`y`,Math.min(u+d*f,u+d*(f+a)),Math.max(u+d*f,u+d*(f+a)),[[e,r],[n,r],[n,i],[e,i]],o)},h=o.startsWith(`tile_`),g=o===c?2:8,_=(e,t,n)=>{h||o===c?p(e,t,r,n,g,o):(p(e,t,r,r+100,14,`#f1efe9`),p(e,t,r+100,n,8,o))},y=(e,t)=>_(e,t,m),b=l?s.x0:s.y0,x=l?s.x1:s.y1,S=b;(j[(l?`h`:`v`)+u]??[]).slice().sort((e,t)=>e.a-t.a).forEach(e=>{let t=!e.win&&e.zt>=m-1,n=e.a+(t?a/2:0),r=e.b-(t?a/2:0);if(r<=b||n>=x)return;n>S&&y(S,n);let i=Math.max(n,b),s=Math.min(r,x);e.win&&_(i,s,e.zb),p(i,s,e.zt,m,g,o),S=Math.max(S,r)}),x>S&&y(S,x)})),(e.stairs??[]).forEach(e=>{let n=g[e.to],i=n?n.elevation??0:r+f,a=F(e,r,i);(a.prisms??[]).forEach(e=>t.prism(e.axis,e.a,e.b,e.pts,e.mat)),(a.solids??[]).forEach(e=>t.solids.push({x0:e[0],y0:e[1],x1:e[2],y1:e[3],z0:e[4],z1:e[5]})),a.parts.forEach(e=>{let n=e.b,r={tread:`granite`,body:`plaster`,glass:`balustrade`,wood:`darktimber`,post:`darktimber`,steplight:`emissive`}[e.k];t.box(n[0],n[1],n[2],n[3],n[4],n[5],r,e.k===`tread`||e.k===`body`?`floor`:e.k===`glass`||e.k===`post`?`solid`:`none`)})}),(e.canopies??[]).forEach(e=>{let n=V(e),i=r+(e.z??0);t.box(n.x0,n.y0,n.x1,n.y1,i,i+(e.thickness??60),`canopy`),t.box(n.x0,n.y0,n.x1,n.y0+60,i-60,i,`frame`),t.box(n.x0,n.y1-60,n.x1,n.y1,i-60,i,`frame`)}),(e.pergolas??[]).forEach(e=>{let n=V(e),i=r+(e.z??2700),a=e.beam??150,o=e.spacing??1e3;t.box(n.x0,n.y0,n.x1,n.y0+a,i-220,i,`frame`),t.box(n.x0,n.y1-a,n.x1,n.y1,i-220,i,`frame`),t.box(n.x0,n.y0,n.x0+a,n.y1,i-220,i,`frame`),t.box(n.x1-a,n.y0,n.x1,n.y1,i-220,i,`frame`);let s=Math.max(1,Math.round((n.x1-n.x0)/o));for(let e=1;e<s;e++){let r=n.x0+(n.x1-n.x0)*e/s;t.box(r-a/2,n.y0,r+a/2,n.y1,i-220,i,`frame`)}let c=Math.max(1,Math.round((n.y1-n.y0)/(o*1.6)));for(let e=1;e<c;e++){let r=n.y0+(n.y1-n.y0)*e/c;t.box(n.x0,r-50,n.x1,r+50,i-120,i,`frame`)}e.glass!==!1&&t.box(n.x0,n.y0,n.x1,n.y1,i,i+14,`canopy`)}),x.forEach(n=>{let i=n.type??`default`;if(at.has(i))return;let a=d.findIndex((e,t)=>t>=A&&e.id===n.id);if(a<0)return;if(i===`lift`){let e=V(n),r=(e.x0+e.x1)/2,i=(e.y0+e.y1)/2;t.box(r-300,i-300,r+300,i+300,m-25,m,`emissive`),y({a:[r,i,m-60],I:.9,rad:3.2,cin:.85,cout:.3,room:a});return}if(n.within){let e=V(n),r=(e.x0+e.x1)/2+40,i=n.under_stairs?e.y1-600:e.y0+330,o=Math.min(m,n.under_stairs?D(r,i)?.under??m:m);t.box(r-90,i-90,r+90,i+90,o-20,o,`emissive`),y({a:[r,i,o-50],I:.9,rad:3.4,cin:.7,cout:-.1,room:a});return}let o=V(n),s=o.x0+60,c=o.x1-60,l=o.y0+60,u=o.y1-60,f=c-s,p=u-l;if(n.plain_ceiling){let e=r+n.plain_ceiling,i=(l+u)/2,o=Math.max(1,Math.round(f/1900));t.box(s-2,l-2,c+2,u+2,e,m,`ceiling`);for(let n=0;n<o;n++){let r=s+f*(n+.5)/o;for(let n=0;n<6;n++){let a=85*Math.cos(Math.asin((n+.5)/6)),o=85/6;for(let s of[-1,1])t.box(r-a,s>0?i+n*o:i-(n+1)*o,r+a,s>0?i+(n+1)*o:i-n*o,e-8,e,`emissive`)}y({a:[r,i,e-30],I:1.25,rad:4.8,cin:.75,cout:0,col:nt,room:a})}y({a:[s+500,i,e-1500],b:[c-500,i,e-1500],dir:st,cin:.3,cout:-.4,I:.5,rad:4.2,col:nt,room:a})}else if(i!==`stair`){let d=Math.round(Math.min(560,Math.max(260,Math.min(f,p)*.18))),h=m,g=m-180;t.box(s,l,c,l+d,g,h,`ceiling`),t.box(s,u-d,c,u,g,h,`ceiling`),t.box(s,l+d,s+d,u-d,g,h,`ceiling`),t.box(c-d,l+d,c,u-d,g,h,`ceiling`);let _=i===`kitchen`;_||(t.box(s+d,l+d-20,c-d,l+d,h-70,h-30,`emissive`),t.box(s+d,u-d,c-d,u-d+20,h-70,h-30,`emissive`),t.box(s+d-20,l+d,s+d,u-d,h-70,h-30,`emissive`),t.box(c-d,l+d,c-d+20,u-d,h-70,h-30,`emissive`));let v=h-50,b=(e,t,n,r)=>y({a:[e,t,v],b:[n,r,v],dir:st,cin:.35,cout:-.45,I:.55,rad:4.2,col:tt,room:a});if(!_)b(s+d,l+d-10,c-d,l+d-10),b(s+d,u-d+10,c-d,u-d+10),b(s+d-10,l+d,s+d-10,u-d),b(c-d+10,l+d,c-d+10,u-d);else{let i=(l+u)/2,f=s+d+400,p=c-d-400;[i-330,i+330].forEach(e=>{t.box(f,e-25,p,e+25,g-12,g,`trim`),t.box(f+20,e-15,p-20,e+15,g-14,g-12,`emissive`),y({a:[f,e,g-30],b:[p,e,g-30],dir:ot,cin:.8,cout:.2,I:1.1,rad:4.5,col:nt,room:a})}),(e.furniture??[]).filter(e=>e.room===n.id&&e.type===`wall_cabinet`).forEach(e=>{let n=o.x0+(e.at?.[0]??0),i=o.y0+(e.at?.[1]??0),s=e.size?.[0]??600,c=e.size?.[1]??350,l=s>=c,u=n+s/2,d=i+c/2,f=r+1385;t.box(l?n+40:u-12,l?d-12:i+40,l?n+s-40:u+12,l?d+12:i+c-40,f,f+12,`emissive`),y({a:[l?n+40:u,l?d:i+40,f-20],b:[l?n+s-40:u,l?d:i+c-40,f-20],dir:ot,cin:.5,cout:-.2,I:.8,rad:2.2,col:nt,room:a})})}let x=(e,n)=>{t.box(e-55,n-55,e+55,n+55,g-8,g,`trim`),t.box(e-40,n-40,e+40,n+40,g-10,g-8,`emissive`),y({a:[e,n,g-30],I:_?1.5:1.15,rad:4.8,cin:.92,cout:.45,col:_?nt:void 0,room:a})},S=Math.max(1,Math.round((f-2*d)/1100)),C=Math.max(1,Math.round((p-2*d)/1100));for(let e=0;e<=S;e++){let t=s+d/2+(f-d)*e/S;x(t,l+d/2),x(t,u-d/2)}for(let e=1;e<C;e++){let t=l+d/2+(p-d)*e/C;x(s+d/2,t),x(c-d/2,t)}}else y({a:[s+300,(l+u)/2,m-60],b:[c-300,(l+u)/2,m-60],I:1.1,rad:5.5,cin:.55,cout:-.3,room:a})}),(e.stairs??[]).forEach(e=>{let t=g[e.to],n=t?t.elevation??0:r+f;F(e,r,n).parts.filter(e=>e.k===`steplight`).forEach(e=>y({a:[(e.b[0]+e.b[2])/2,(e.b[1]+e.b[3])/2,(e.b[4]+e.b[5])/2],dir:st,I:.28,rad:2.2,cin:.5,cout:-.3,col:rt}))}),(e.openings??[]).forEach(e=>{if(e.type===`window`)return;let n=C[e.room];if(!n||!v)return;let a=V(n),o=e.side??`south`,s=e.offset??0,c=e.width??900,l=o===`south`||o===`north`,u=o===`south`?a.y0:o===`north`?a.y1:o===`west`?a.x0:a.x1;if(!(l?u===v.y0||u===v.y1:u===v.x0||u===v.x1))return;let d=o===`east`?1:o===`west`?-1:0,f=o===`north`?1:o===`south`?-1:0,p=(l?a.x0:a.y0)+s+c/2,m=i/2+90,h=l?p:u+d*m,g=l?u+f*m:p;ee.some(e=>{let t=V(e);return h>t.x0&&h<t.x1&&g>t.y0&&g<t.y1})||(y({a:[h,g,r+2200],dir:new _(d*.55,-.85,-f*.55),I:1.5,rad:7,cin:.35,cout:-.35,col:it,ext:!0}),t.box(h-(l?90:25),g-(l?25:90),h+(l?90:25),g+(l?25:90),r+2250,r+2330,`emissive`))});let P=(e,n,r,i)=>{let a=Math.max(1,Math.round((e.x1-e.x0)/r)),o=Math.max(1,Math.round((e.y1-e.y0)/r));for(let r=0;r<a;r++)for(let s=0;s<o;s++){let c=e.x0+(e.x1-e.x0)*(r+.5)/a,l=e.y0+(e.y1-e.y0)*(s+.5)/o;t.box(c-60,l-60,c+60,l+60,n-14,n,`emissive`),y({a:[c,l,n-30],I:i,rad:7.5,cin:.8,cout:.3,col:it,ext:!0})}};(e.canopies??[]).forEach(e=>P(V(e),r+(e.z??0),2200,1.6)),x.forEach(e=>{if(e.type===`porch`||e.type===`veranda`){let t=V(e);P({x0:t.x0+200,x1:t.x1-200,y0:t.y0+200,y1:t.y1-200},m,2400,1.5)}})}),{doors:l,curtains:u,rooms:d,fixtures:f,spots:p,levelElev:m}}function lt(e,t,n){t.box(-6e4,-5250,8e4,6e4,-260,-200,`grass`,`floor`),t.box(-6e4,-45e3,8e4,-5250,-260,-120,`road`,`floor`),(e.outbuildings??[]).forEach(e=>{if(e.style===`paved`&&e.origin&&e.size){let n=V(e),r=e.z??0;t.box(n.x0,n.y0,n.x1,n.y1,r-60,r,`paver`,`floor`)}}),(e.facade_features??[]).forEach(e=>{if(!e.origin||!e.size)return;let r=V(e),i=e.z??0;if(t.box(r.x0,r.y0,r.x1,r.y1,i,i+(e.height??3e3),e.type===`stone_pillar`?`stone`:`plaster`),e.type===`stone_pillar`){let e=(r.x0+r.x1)/2;t.box(e-130,r.y0-70,e+130,r.y0,i+120,i+200,`emissive`),n.push({a:U(e,r.y0-90,i+160),b:U(e,r.y0-90,i+160),dir:new _(0,1,0),cin:.6,cout:0,I:1.8,rad:6.5,col:it,ext:!0,room:-1})}}),(e.context_buildings??[]).forEach(e=>{let n=e.origin[0],r=e.origin[1],i=n+e.size[0],a=r+e.size[1],o=e.height??9e3;t.box(n,r,i,a,0,o,`plaster`),[2850,5850].forEach(e=>t.box(n-250,r-350,i+250,r+80,e,e+300,`darktimber`,`none`)),t.box(n-200,r-200,i+200,a+200,o,o+200,`roof`,`none`);for(let e=0;e<3;e++){let i=n+900+e*2300;[[700,1900],[3700,1900],[6700,1900]].forEach(e=>{t.box(i,r-25,i+1500,r+5,e[0],e[0]+e[1],`glass`,`none`),t.box(i-50,r-40,i+1550,r,e[0]-50,e[0],`frame`,`none`)})}});let r=(e,n,r,i)=>{t.box(e,r,n,i,-200,450,`plaster`),t.box(e+120,r+120,n-120,i-120,440,470,`soil`,`none`);let a=Math.max(1,Math.round((n-e)/900));for(let o=0;o<a;o++){let s=e+(n-e)*(o+.5)/a,c=(r+i)/2,l=380+o*137%5*70;t.sphere(s,c,450+l,l,`leaf`,1.1)}},i=(e.outbuildings??[]).find(e=>e.id===`driveway`&&e.origin&&e.size),a=i?V(i).x1+170:10150;r(-1400,4300,-5200,-4350),r(a+150,a+3050,-5200,-4350),r(-1400,200,-4350,-1200),t.box(a,-5200,a+115,-300,0,1050,`plaster`)}var ut=40,dt=new b(1,.86,.68),ft=`
uniform vec4 uRR[${ut}]; uniform vec4 uRI[${ut}]; uniform vec2 uRS[${ut}]; uniform vec2 uEx;
uniform sampler2D uLT; uniform int uNR; uniform float uLights; uniform float uExtL; uniform vec3 uLightCol; uniform float uRoomK; uniform float uIndoor;
varying vec3 vRW;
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
  vec3 hv = normalize(l + V); spc += t3.rgb * pow(max(dot(N, hv), 0.0), 120.0) * at * step(0.0, dot(N, l));
}`,pt=`
{
  vec3 Pw = vRW; vec3 Nw = normalize(inverseTransformDirection(normal, viewMatrix)); vec3 Vw = normalize(cameraPosition - Pw);
  vec3 dif = vec3(0.0), spc = vec3(0.0), dex = vec3(0.0), sex = vec3(0.0); bool inR = false, inF = false; vec3 Pf = Pw + Nw * 0.06;   // Pf: a point just in front of the surface, so interior wall faces count as indoors
  for (int i = 0; i < ${ut}; i++) {
    if (i >= uNR) break; vec4 r = uRR[i]; vec4 f = uRI[i];
    if (Pw.x > r.x && Pw.x < r.z && Pw.z > r.y && Pw.z < r.w && Pw.y > f.x - 0.2 && Pw.y < f.y + 0.03) inR = true;
    if (Pf.x > r.x && Pf.x < r.z && Pf.z > r.y && Pf.z < r.w && Pf.y > f.x - 0.2 && Pf.y < f.y + 0.03) inF = true;
    if (Pw.x < r.x - 0.13 || Pw.x > r.z + 0.13 || Pw.z < r.y - 0.13 || Pw.z > r.w + 0.13 || Pw.y < f.x - 0.2 || Pw.y > f.y + 0.03) continue;
    int s0 = int(uRS[i].x), n0 = int(uRS[i].y);
    for (int j = 0; j < n0; j++) fxl(s0 + j, Pw, Nw, Vw, dif, spc);
    dif += vec3(0.05);
  }
  if (!inR && uExtL > 0.001) { int e0 = int(uEx.x), en = int(uEx.y); for (int j = 0; j < en; j++) fxl(e0 + j, Pw, Nw, Vw, dex, sex); }
  vec3 rl = (dif * uLights + dex * uExtL) * uLightCol;
  vec3 sl = (spc * uLights + sex * uExtL) * uLightCol;
  float gl = smoothstep(0.7, 0.2, roughnessFactor);
  reflectedLight.directDiffuse += diffuseColor.rgb * rl * uRoomK;
  reflectedLight.directSpecular += sl * gl * 0.6;
  float ik = inF ? uIndoor : 1.0;
  reflectedLight.indirectDiffuse *= ik; reflectedLight.indirectSpecular *= ik;
}`,mt=class{u={uRR:{value:Array.from({length:ut},()=>new y)},uRI:{value:Array.from({length:ut},()=>new y)},uRS:{value:Array.from({length:ut},()=>new R)},uEx:{value:new R},uLT:{value:null},uNR:{value:0},uLights:{value:1},uExtL:{value:0},uLightCol:{value:dt},uRoomK:{value:.9},uIndoor:{value:.06}};counts;constructor(e,t){let n=e.slice(0,ut),r=[];n.forEach((e,n)=>{let i=r.length;t.forEach(e=>{!e.ext&&e.room===n&&r.push(e)}),this.u.uRS.value[n].set(i,r.length-i),this.u.uRR.value[n].set(e.x0*B,-e.y1*B,e.x1*B,-e.y0*B),this.u.uRI.value[n].set(e.e*B,e.top*B,(e.x0+e.x1)*B/2,-(e.y0+e.y1)*B/2)}),this.u.uNR.value=n.length;let i=r.length;t.forEach(e=>{(e.ext||e.room<0||e.room>=ut)&&r.push(e)}),this.u.uEx.value.set(i,r.length-i);let a=Math.max(1,Math.ceil(r.length*4/1024)),o=new Float32Array(a*1024*4);r.forEach((e,t)=>{let n=t*16;o.set([e.a.x,e.a.y,e.a.z,e.cin,e.b.x,e.b.y,e.b.z,e.cout,e.dir.x,e.dir.y,e.dir.z,e.I,e.col.r,e.col.g,e.col.b,e.rad],n)});let s=new g(o,1024,a,le,ke);s.minFilter=s.magFilter=ne,s.generateMipmaps=!1,s.needsUpdate=!0,this.u.uLT.value=s,this.counts={fixtures:r.length,outdoor:r.length-i,rooms:n.length}}patch(e){if(!(e instanceof H)||e.transparent||e.userData.roomLit)return;e.userData.roomLit=!0;let t=this.u,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
`+ft).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
`+pt)},e.customProgramCacheKey=()=>`roomlit`,e.needsUpdate=!0}patchScene(e){e.traverse(e=>{let t=e;t.isMesh&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>this.patch(e))})}update(e,t){this.u.uLights.value=+!!e,this.u.uExtL.value=t}},ht=1.75,gt=1700,_t=2500,vt=3.4,yt=.74,bt=class{group=new r;hinged=[];sliders=[];lifts=[];constructor(t,n){this.group.name=`doors`;let i=n.get(`door`),a=n.get(`metal`),o=n.get(`glass`),s=n.get(`frame`);for(let c of t){let t=c.b-c.a,l=c.hor?(c.a+c.b)/2:c.c,u=c.hor?c.c:(c.a+c.b)/2;if(c.kind===`lift`){let r=t/2+4,i=c.zt-c.e-10,o=n.get(c.col??`metal`),s=[0,1].map(()=>{let t=new e(ie(new G(r*B,i*B,.04),r*B,i*B,.04),o);return t.castShadow=t.receiveShadow=!0,this.group.add(t),t}),d=new e(new G(.012,i*B,.05),a);d.position.set(0,0,0),s[0].add(d),this.lifts.push({def:c,panels:s,W:r,cx:l,cy:u,pos:0,wantOpen:!1}),this.poseLift(this.lifts[this.lifts.length-1])}else if(c.kind===`leaf`){let o=t>=1300,s=o?t/2-10:t-10,d=c.zt-c.e-20,f={def:c,leaves:(o?[{at:c.a+5,s:1},{at:c.b-5,s:-1}]:c.hinge===`end`?[{at:c.b-5,s:-1}]:[{at:c.a+5,s:1}]).map(t=>{let o=c.hor?t.at:c.c,l=c.hor?c.c:t.at,u=new r;if(u.position.copy(U(o,l,c.e+10)),c.style===`planks`)return this.planks(u,s*B,d*B,n),this.group.add(u),{pivot:u,hx:o,hy:l,s:t.s};let f=new e(ie(new G(s*B,d*B,.045),s*B,d*B,.045),c.col?n.get(c.col):i);f.position.set(s*B/2,d*B/2,0),f.castShadow=f.receiveShadow=!0,u.add(f);for(let t of[-1,1]){let n=new e(new G(.13,.022,.02),a);n.position.set(s*B-.1,1,t*.04),u.add(n);let r=new e(new G(.05,.05,.012),a);r.position.set(s*B-.045,1,t*.03),u.add(r)}for(let t of[.25,1,1.9]){let n=new e(new L(.009,.009,.1,8),a);n.position.set(.008,t,0),u.add(n)}return this.group.add(u),{pivot:u,hx:o,hy:l,s:t.s}}),cx:l,cy:u,theta:0,omega:0,k:c.inward,wantOpen:!1};this.hinged.push(f),this.pose(f)}else{let n=t/2+20,i=c.zt-c.e-60,a=t=>{let a=new r,c=n*B,l=i*B,u=new e(new G(c,l,.012),o);u.position.set(c/2,l/2,0),a.add(u);let d=[[0,0,c,45*B],[0,l-45*B,c,45*B],[0,0,45*B,l],[c-45*B,0,45*B,l]];for(let t of d){let n=new e(new G(t[2],t[3],.04),s);n.position.set(t[0]+t[2]/2,t[1]+t[3]/2,0),n.castShadow=!0,a.add(n)}return this.group.add(a),a},d=a(0),f=a(1),p=(e,t,n)=>{e.position.copy(c.hor?U(t,c.c+n,c.e+30):U(c.c+n,t,c.e+30)),e.rotation.y=c.hor?0:Math.PI/2};p(d,c.a-10,-22);let m={def:c,panel:f,x0:c.b-n+10,travel:t/2-30,cx:l,cy:u,pos:0,wantOpen:!1,u:22,hx:()=>new _};m.place=p,this.sliders.push(m),p(f,m.x0,m.u)}}}planks(t,n,r,i){let a=i.get(`#141416`),o=i.get(`teak`),s=Math.max(6,Math.round(n/.1)),c=n/s,l=(n,r,i,a,o,s,c)=>{let l=new e(ie(new G(n,r,i),n,r,i),c);l.position.set(a,o,s),l.castShadow=l.receiveShadow=!0,t.add(l)};l(n,r,.034,n/2,r/2,0,i.get(`#3a1f10`));for(let e=0;e<s;e++)l(c-.005,r,.048,(e+.5)*c,r/2,0,o);for(let e of[-1,1]){l(.035,r*.6,.022,n-.11,r*.5,e*.075,a);for(let t of[r*.26,r*.74])l(.022,.022,.05,n-.11,t,e*.045,a);l(.05,.05,.012,n-.04,r*.45,e*.029,a)}}poseLift(e){let t=e.def,n=e.W-8;[0,1].forEach(r=>{let i=e.panels[r],a=r===0?t.a-2-n*e.pos:t.b+2-e.W+n*e.pos;i.position.copy(t.hor?U(a+e.W/2,t.c,t.e+5):U(t.c,a+e.W/2,t.e+5)),i.position.y+=(t.zt-t.e-10)*B/2,i.rotation.y=t.hor?0:Math.PI/2})}pose(e){let t=e.def,n=e.theta;for(let r of e.leaves){let i=t.hor?[r.s,0]:[0,r.s],a=t.hor?[0,e.k]:[e.k,0],o=i[0]*Math.cos(n)+a[0]*Math.sin(n),s=i[1]*Math.cos(n)+a[1]*Math.sin(n);r.pivot.rotation.y=Math.atan2(s,o)}}settle(e){for(let t=0;t<80;t++)this.update(.05,e)}update(e,t){let n=t.x/B,r=-t.z/B,i=t.y/B,a=(e,t,a,o)=>Math.abs(i-(a+1600))>1500?!1:Math.hypot(n-e,r-t)<(o?_t:gt),o=Math.min(e,.05);for(let e of this.hinged){let t=e.def,n=a(e.cx,e.cy,t.e,e.wantOpen);e.wantOpen=n;let r=n?t.open===void 0?ht:t.open*Math.PI/180:0,i=o/4;for(let n=0;n<4;n++){let n=vt*vt*(r-e.theta)-2*yt*vt*e.omega;e.omega+=n*i,e.theta+=e.omega*i,e.theta<0&&(e.theta=0,e.omega=Math.abs(e.omega)<.3?0:-e.omega*.15);let a=t.open===void 0?1.95:t.open*Math.PI/180+.02;e.theta>a&&(e.theta=a,e.omega=0)}this.pose(e)}for(let e of this.lifts){let t=e.def,n=a(e.cx,e.cy,t.e,e.wantOpen);e.wantOpen=n,e.pos+=(+!!n-e.pos)*(1-Math.exp(-2.6*o)),Math.abs(e.pos-+!!n)<.002&&(e.pos=+!!n),this.poseLift(e)}for(let e of this.sliders){let t=e.def,n=a(e.cx,e.cy,t.e,e.wantOpen);e.wantOpen=n;let r=+!!n,i=1-Math.exp(-3.2*o);e.pos+=(r-e.pos)*i,e.place(e.panel,e.x0-e.travel*e.pos,e.u)}}},xt=.095,St=.028;function Ct(t){let n=new r;n.name=`curtains`;let i=new H({color:K(`#7d6a3e`),roughness:.95,side:2}),a=new Map,o=e=>a.get(e)??a.set(e,new H({color:K(e),roughness:.95,side:2})).get(e),s=new Map,l=e=>s.get(e)??s.set(e,new H({color:K(e),roughness:.95,side:2,transparent:!0,opacity:.88,emissive:K(e),emissiveIntensity:.18})).get(e),u=new H({color:K(`#b98f4e`),roughness:.3,metalness:.6}),d=new H({color:K(`#3a3a3c`),roughness:.35,metalness:.6}),f=new Map,p=(e,t,n=xt,r=St)=>{let i=(Math.round(e*100)*1e4+Math.round(t*100))*(n===xt?1:-1),a=f.get(i);if(a)return a;let o=Math.max(8,Math.round(e/.012));a=new I(e,t,o,6);let s=a.getAttribute(`position`);for(let e=0;e<s.count;e++){let i=s.getX(e),a=r*(.8+.2*(1-(s.getY(e)+t/2)/t));s.setZ(e,a*Math.sin(i/n*Math.PI*2)+r*.43*Math.sin(i/(n*2.7)*Math.PI*2+1.3))}return a.computeVertexNormals(),f.set(i,a),a},m=new H({color:K(`#f6f3ec`),roughness:1,side:2,transparent:!0,opacity:.64,depthWrite:!1,emissive:K(`#f6f3ec`),emissiveIntensity:.12}),h=new H({color:K(`#d9ccb2`),roughness:.95,side:2}),g=t=>{let r=t.zt-t.zb<700,i=r?80:150,a=r?.6:1,o=r?1:2,s=[[48,t.zt-12]],l=t.zt-12-(r?25:40);s.push([48,l]);for(let e=0;e<o;e++){for(let e of[.2,.4,.6,.8,1])s.push([48+11*Math.sin(Math.PI*e),l-i*e]);l-=i}for(let e=0;e<3;e++){let t=e*5;for(let[e,n]of[[24+t,-14],[34+t,-40],[30+t,-62],[16+t,-68],[6,-38]])s.push([48+e,l+n*a]);l-=36*a}let u=t.a+14,d=t.b-14,f=[],p=[];s.forEach(([e,n],r)=>{for(let r of[u,d]){let i=t.hor?U(r,t.c+t.inward*e,n):U(t.c+t.inward*e,r,n);f.push(i.x,i.y,i.z)}if(r){let e=r*2;p.push(e-2,e,e-1,e-1,e,e+1)}});let m=new c;m.setAttribute(`position`,new T(f,3)),m.setIndex(p),m.computeVertexNormals();let g=new e(m,h);g.castShadow=g.receiveShadow=!0,n.add(g)};for(let a of t){if(a.roman){g(a);continue}let t=a.rod===`brass`?u:d,s=a.b-a.a,c=a.zt+120,f=a.short?a.zb-35:a.e+25,h=!!(a.sheer&&a.cloth),_=c-f,v=a.inward*(a.hw+(h?72:a.sheer?140:85)),y=s*.2+60,b=(e,t,n=v)=>a.hor?U(e,a.c+n,t):U(a.c+n,e,t),x=a.hor?0:Math.PI/2;if(!h)for(let t of[0,1]){let r=t===0?a.a-60+y/2:a.b+60-y/2,s=new e(p(y*B,_*B),a.cloth?l(a.cloth):a.drape?o(a.drape):i);s.position.copy(b(r,(c+f)/2-40)),s.rotation.y=x,s.castShadow=!0,s.receiveShadow=!0,s.scale.set(1,(_-80)/_,1),n.add(s)}if(a.sheer){let r=a.inward*(a.hw+72),i=h?c-10:c-45,o=i-f;for(let[t,s]of a.door?[[a.a-60,(a.a+a.b)/2],[a.b-240,a.b+60]]:[[a.a-60,a.b+60]]){let a=new e(p((s-t)*B,o*B,.07,.013),m);a.position.copy(b((t+s)/2,(i+f)/2,r)),a.rotation.y=x,a.receiveShadow=!0,n.add(a)}let l=h?null:new e(new L(.007,.007,(s+200)*B,8),t);l&&(l.rotation.set(0,x,Math.PI/2,`YXZ`),l.position.copy(b((a.a+a.b)/2,i,r)),n.add(l))}let S=(s+520)*B,C=new e(new L(.012,.012,S,10),t);C.rotation.z=Math.PI/2,C.position.copy(b((a.a+a.b)/2,c));let w=new r;w.position.copy(C.position),w.rotation.y=x,C.position.set(0,0,0),w.add(C);for(let n of[-1,1]){let r=new e(new k(.024,10,8),t);r.position.set(n*S/2,0,0),w.add(r)}n.add(w)}return n}var wt=class t extends e{constructor(){let e=t.SkyShader,n=new a({name:e.name,uniforms:x.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:1,depthWrite:!1});super(new G(1,1,1),n),this.isSky=!0}};wt.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new _},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Tt=class{scene;renderer;sky=new wt;sun=new u(16777215,3);moon=new u(9414360,0);hemi=new f(12374766,7039576,.25);stars;pmrem;envRT=null;day=1;center=new _(4.4,3,-4.2);constructor(e,t){this.scene=e,this.renderer=t,this.sky.scale.setScalar(45e4),e.add(this.sky);let n=this.sky.material.uniforms;n.turbidity.value=4,n.rayleigh.value=1.6,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.8,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.radius=3;let r=this.sun.shadow.camera;r.left=-24,r.right=24,r.top=24,r.bottom=-24,r.near=1,r.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.sun.target.position.copy(this.center),e.add(this.sun,this.sun.target,this.moon,this.moon.target,this.hemi),this.moon.target.position.copy(this.center);let i=1800,a=new Float32Array(i*3);for(let e=0;e<i;e++){let t=new _().randomDirection();t.y=Math.abs(t.y)*.95+.05,t.normalize().multiplyScalar(900),a.set([t.x,t.y,t.z],e*3)}let o=new c;o.setAttribute(`position`,new O(a,3)),this.stars=new se(o,new Se({color:16777215,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),e.add(this.stars),this.pmrem=new E(t)}set(e,t=!0){let n=(e-6)/12,r=Math.sin(Math.PI*n),i=Math.max(-.2,Math.min(1.25,r*1.25)),a=Math.PI*n,o=new _(Math.cos(a)*Math.cos(i),Math.sin(i),.42*Math.cos(i)).normalize();this.day=N.smoothstep((r+.02)/.27,0,1),this.sky.material.uniforms.sunPosition.value.copy(o),this.sun.position.copy(this.center).addScaledVector(o,70);let s=Math.max(0,Math.min(1,r/.12)),c=Math.max(0,1-o.y*2.2);this.sun.intensity=2.6*Math.min(1,o.y*3.5+.15)*s,this.sun.color.setRGB(1,.94-.25*c,.84-.45*c),this.sun.visible=this.sun.intensity>.01,this.moon.position.copy(this.center).add(new _(-30,50,20)),this.moon.intensity=.22*(1-this.day),this.hemi.intensity=.02+.03*this.day,this.stars.material.opacity=Math.max(0,1-this.day*1.6),this.scene.environmentIntensity=.03+.06*this.day,this.renderer.shadowMap.needsUpdate=!0,t&&this.updateEnv()}updateEnv(){let e=new D;this.scene.remove(this.sky),e.add(this.sky),this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(e,.04),this.scene.add(this.sky),this.scene.environment=this.envRT.texture}},Et={POSITION:[`byte`,`byte normalized`,`unsigned byte`,`unsigned byte normalized`,`short`,`short normalized`,`unsigned short`,`unsigned short normalized`],NORMAL:[`byte normalized`,`short normalized`],TANGENT:[`byte normalized`,`short normalized`],TEXCOORD:[`byte`,`byte normalized`,`unsigned byte`,`short`,`short normalized`,`unsigned short`]},Dt=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Kt(e)}),this.register(function(e){return new qt(e)}),this.register(function(e){return new Zt(e)}),this.register(function(e){return new Qt(e)}),this.register(function(e){return new $t(e)}),this.register(function(e){return new en(e)}),this.register(function(e){return new Jt(e)}),this.register(function(e){return new Yt(e)}),this.register(function(e){return new Xt(e)}),this.register(function(e){return new tn(e)}),this.register(function(e){return new nn(e)}),this.register(function(e){return new rn(e)}),this.register(function(e){return new an(e)}),this.register(function(e){return new on(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let i=new Gt,a=[];for(let e=0,t=this.pluginCallbacks.length;e<t;e++)a.push(this.pluginCallbacks[e](i));i.setPlugins(a),i.setTextureUtils(this.textureUtils),i.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,r,i,t)})}},X={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ot=`KHR_mesh_quantization`,Z={};Z[ne]=X.NEAREST,Z[Te]=X.NEAREST_MIPMAP_NEAREST,Z[be]=X.NEAREST_MIPMAP_LINEAR,Z[m]=X.LINEAR,Z[j]=X.LINEAR_MIPMAP_NEAREST,Z[M]=X.LINEAR_MIPMAP_LINEAR,Z[o]=X.CLAMP_TO_EDGE,Z[q]=X.REPEAT,Z[pe]=X.MIRRORED_REPEAT;var kt={scale:`scale`,position:`translation`,quaternion:`rotation`,morphTargetInfluences:`weights`},At=new b,jt=12,Mt=1179937895,Nt=2,Pt=8,Ft=1313821514,It=5130562;function Lt(e,t){return e.length===t.length&&e.every(function(e,n){return e===t[n]})}function Rt(e){return new TextEncoder().encode(e).buffer}function zt(e){return Lt(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Bt(e,t,n){let r={min:Array(e.itemSize).fill(1/0),max:Array(e.itemSize).fill(-1/0)};for(let i=t;i<t+n;i++)for(let t=0;t<e.itemSize;t++){let n;e.itemSize>4?n=e.array[i*e.itemSize+t]:(t===0?n=e.getX(i):t===1?n=e.getY(i):t===2?n=e.getZ(i):t===3&&(n=e.getW(i)),e.normalized===!0&&(n=N.normalize(n,e.array))),r.min[t]=Math.min(r.min[t],n),r.max[t]=Math.max(r.max[t],n)}return r}function Vt(e){return Math.ceil(e/4)*4}function Ht(e,t=0){let n=Vt(e.byteLength);if(n!==e.byteLength){let r=new Uint8Array(n);if(r.set(new Uint8Array(e)),t!==0)for(let i=e.byteLength;i<n;i++)r[i]=t;return r.buffer}return e}function Ut(){return typeof document>`u`&&typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):document.createElement(`canvas`)}function Wt(e,t){if(typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas){let n;return t===`image/jpeg`?n=.92:t===`image/webp`&&(n=.8),e.convertToBlob({type:t,quality:n})}return new Promise(n=>e.toBlob(n,t))}var Gt=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:`2.0`,generator:`THREE.GLTFExporter r187`}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,i=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,s=r.extensionsRequired,c=new Blob(i,{type:`application/octet-stream`}),l=Object.keys(o),u=Object.keys(s);if(l.length>0&&(a.extensionsUsed=l),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let e=new FileReader;e.readAsArrayBuffer(c),e.onloadend=function(){let n=Ht(e.result),r=new DataView(new ArrayBuffer(Pt));r.setUint32(0,n.byteLength,!0),r.setUint32(4,It,!0);let i=Ht(Rt(JSON.stringify(a)),32),o=new DataView(new ArrayBuffer(Pt));o.setUint32(0,i.byteLength,!0),o.setUint32(4,Ft,!0);let s=new ArrayBuffer(jt),c=new DataView(s);c.setUint32(0,Mt,!0),c.setUint32(4,Nt,!0);let l=jt+o.byteLength+i.byteLength+r.byteLength+n.byteLength;c.setUint32(8,l,!0);let u=new Blob([s,o,i,r,n],{type:`application/octet-stream`}),d=new FileReader;d.readAsArrayBuffer(u),d.onloadend=function(){t(d.result)}}}else if(a.buffers&&a.buffers.length>0){let e=new FileReader;e.readAsDataURL(c),e.onloadend=function(){let n=e.result;a.buffers[0].uri=n,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let i=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&i.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let e in i.gltfExtensions)t.extensions[e]=i.gltfExtensions[e],r[e]=!0;delete i.gltfExtensions}Object.keys(i).length>0&&(t.extras=i)}catch(t){console.warn(`THREE.GLTFExporter: userData of '`+e.name+`' won't be serialized because of JSON.stringify error - `+t.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let t=new Map;t.set(!0,this.uid++),t.set(!1,this.uid++),this.uids.set(e,t)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new _;for(let n=0,r=e.count;n<r;n++)if(Math.abs(t.fromBufferAttribute(e,n).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new _;for(let e=0,t=n.count;e<t;e++)r.fromBufferAttribute(n,e),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(e,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,n){if(e===n)return e;function r(e){return e.colorSpace===`srgb`?function(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}:function(e){return e}}e instanceof t&&(e=await this.decompressTextureAsync(e)),n instanceof t&&(n=await this.decompressTextureAsync(n));let i=e?e.image:null,a=n?n.image:null,o=Math.max(i?i.width:0,a?a.width:0),s=Math.max(i?i.height:0,a?a.height:0),c=Ut();c.width=o,c.height=s;let u=c.getContext(`2d`,{willReadFrequently:!0});u.fillStyle=`#00ffff`,u.fillRect(0,0,o,s);let d=u.getImageData(0,0,o,s);if(i){u.drawImage(i,0,0,o,s);let t=r(e),n=u.getImageData(0,0,o,s).data;for(let e=2;e<n.length;e+=4)d.data[e]=t(n[e]/256)*256}if(a){u.drawImage(a,0,0,o,s);let e=r(n),t=u.getImageData(0,0,o,s).data;for(let n=1;n<t.length;n+=4)d.data[n]=e(t[n]/256)*256}u.putImageData(d,0,0);let f=(e||n).clone();return f.source=new l(c),f.colorSpace=``,f.channel=(e||n).channel,e&&n&&e.channel!==n.channel&&console.warn(`THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match.`),console.warn(`THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures.`),f}async buildNormalMapTextureAsync(e,n,r){e instanceof t&&(e=await this.decompressTextureAsync(e));let i=e.image,a=Ut();a.width=i.width,a.height=i.height;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(i,0,0,a.width,a.height);let s=o.getImageData(0,0,a.width,a.height),c=s.data;for(let e=0;e<c.length;e+=4)n&&(c[e+0]=255-c[e+0]),r&&(c[e+1]=255-c[e+1]);o.putImageData(s,0,0);let u=e.clone();return u.source=new l(a),u}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw Error(`THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.`);return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||=[{byteLength:0}],n.push(e),0}processBufferView(e,t,n,r,i){let a=this.json;a.bufferViews||=[];let o;switch(t){case X.BYTE:case X.UNSIGNED_BYTE:o=1;break;case X.SHORT:case X.UNSIGNED_SHORT:o=2;break;default:o=4}let s=e.itemSize*o;i===X.ARRAY_BUFFER&&(s=Math.ceil(s/4)*4);let c=Vt(r*s),l=new DataView(new ArrayBuffer(c)),u=0;for(let i=n;i<n+r;i++){for(let n=0;n<e.itemSize;n++){let r;e.itemSize>4?r=e.array[i*e.itemSize+n]:(n===0?r=e.getX(i):n===1?r=e.getY(i):n===2?r=e.getZ(i):n===3&&(r=e.getW(i)),e.normalized===!0&&(r=N.normalize(r,e.array))),t===X.FLOAT?l.setFloat32(u,r,!0):t===X.INT?l.setInt32(u,r,!0):t===X.UNSIGNED_INT?l.setUint32(u,r,!0):t===X.SHORT?l.setInt16(u,r,!0):t===X.UNSIGNED_SHORT?l.setUint16(u,r,!0):t===X.BYTE?l.setInt8(u,r):t===X.UNSIGNED_BYTE&&l.setUint8(u,r),u+=o}u%s!==0&&(u+=s-u%s)}let d={buffer:this.processBuffer(l.buffer),byteOffset:this.byteOffset,byteLength:c};return i!==void 0&&(d.target=i),i===X.ARRAY_BUFFER&&(d.byteStride=s),this.byteOffset+=c,a.bufferViews.push(d),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||=[],new Promise(function(r){let i=new FileReader;i.readAsArrayBuffer(e),i.onloadend=function(){let e=Ht(i.result),a={buffer:t.processBuffer(e),byteOffset:t.byteOffset,byteLength:e.byteLength};t.byteOffset+=e.byteLength,r(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,r){let i=this.json,a={1:`SCALAR`,2:`VEC2`,3:`VEC3`,4:`VEC4`,9:`MAT3`,16:`MAT4`},o;if(e.array.constructor===Float32Array)o=X.FLOAT;else if(e.array.constructor===Int32Array)o=X.INT;else if(e.array.constructor===Uint32Array)o=X.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=X.SHORT;else if(e.array.constructor===Uint16Array)o=X.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=X.BYTE;else if(e.array.constructor===Uint8Array)o=X.UNSIGNED_BYTE;else throw Error(`THREE.GLTFExporter: Unsupported bufferAttribute component type: `+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let s=Bt(e,n,r),c;t!==void 0&&(c=e===t.index?X.ELEMENT_ARRAY_BUFFER:X.ARRAY_BUFFER);let l=this.processBufferView(e,o,n,r,c),u={bufferView:l.id,byteOffset:l.byteOffset,componentType:o,count:r,max:s.max,min:s.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),i.accessors||=[],i.accessors.push(u)-1}processImage(e,t,n,r=`image/png`){if(e!==null){let i=this,a=i.cache,o=i.json,s=i.options,c=i.pending;a.images.has(e)||a.images.set(e,{});let l=a.images.get(e),u=r+`:flipY/`+n.toString();if(l[u]!==void 0)return l[u];o.images||=[];let d={mimeType:r},f=Ut();f.width=Math.min(e.width,s.maxTextureSize),f.height=Math.min(e.height,s.maxTextureSize);let p=f.getContext(`2d`,{willReadFrequently:!0});if(n===!0&&(p.translate(0,f.height),p.scale(1,-1)),e.data!==void 0){t!==1023&&console.error(`GLTFExporter: Only RGBAFormat is supported.`,t),(e.width>s.maxTextureSize||e.height>s.maxTextureSize)&&console.warn(`GLTFExporter: Image size is bigger than maxTextureSize`,e);let n=new Uint8ClampedArray(e.height*e.width*4);for(let t=0;t<n.length;t+=4)n[t+0]=e.data[t+0],n[t+1]=e.data[t+1],n[t+2]=e.data[t+2],n[t+3]=e.data[t+3];p.putImageData(new ImageData(n,e.width,e.height),0,0)}else if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas)p.drawImage(e,0,0,f.width,f.height);else throw Error(`THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.`);s.binary===!0?c.push(Wt(f,r).then(e=>i.processBufferViewImage(e)).then(e=>{d.bufferView=e})):d.uri=ee.getDataURL(f,r);let m=o.images.push(d)-1;return l[u]=m,m}throw Error(`THREE.GLTFExporter: No valid image data found. Unable to process texture.`)}processSampler(e){let t=this.json;t.samplers||=[];let n={magFilter:Z[e.magFilter],minFilter:Z[e.minFilter],wrapS:Z[e.wrapS],wrapT:Z[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,i=this.json;if(r.textures.has(e))return r.textures.get(e);i.textures||=[],e instanceof t&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),s={sampler:this.processSampler(e)};a===`image/webp`?(s.extensions=s.extensions||{},s.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):s.source=o,e.name&&(s.name=e.name),await this._invokeAllAsync(async function(t){t.writeTexture&&await t.writeTexture(e,s)});let c=i.textures.push(s)-1;return r.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,r=this.json,i=t!==void 0&&t.hasAttribute(`tangent`),a=e.normalMap?e.uuid+`:`+i:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn(`GLTFExporter: THREE.ShaderMaterial not supported.`),null;r.materials||=[];let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn(`GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.`);let s=e.color.toArray().concat([e.opacity]);if(Lt(s,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let t=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),n={index:await this.processTextureAsync(t),texCoord:t.channel};this.applyTextureTransform(n,t),o.pbrMetallicRoughness.metallicRoughnessTexture=n}if(e.map){let t={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(t,e.map),o.pbrMetallicRoughness.baseColorTexture=t}if(e.emissive){let t=e.emissive;if(Math.max(t.r,t.g,t.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let t={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(t,e.emissiveMap),o.emissiveTexture=t}}if(e.normalMap){let t=e.normalScale,r=t.x<0,a=i?t.y<0:t.y>0,s=e.normalMap;if(r||a){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let t=n.normalMaps.get(e.normalMap),i=`${r}:${a}`;t[i]===void 0&&(t[i]=await this.buildNormalMapTextureAsync(e.normalMap,r,a)),s=t[i]}let c={index:await this.processTextureAsync(s),texCoord:e.normalMap.channel};Math.abs(t.x)!==1&&(c.scale=Math.abs(t.x)),this.applyTextureTransform(c,e.normalMap),o.normalTexture=c}if(e.aoMap){let t={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(t.strength=e.aoMapIntensity),this.applyTextureTransform(t,e.aoMap),o.occlusionTexture=t}e.transparent?o.alphaMode=`BLEND`:e.alphaTest>0&&(o.alphaMode=`MASK`,o.alphaCutoff=e.alphaTest),e.side===2&&(o.doubleSided=!0),e.name!==``&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(t){t.writeMaterialAsync&&await t.writeMaterialAsync(e,o)});let c=r.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let t=0,n=e.material.length;t<n;t++)r.push(e.material[t].uuid);else r.push(e.material.uuid);let i=r.join(`:`);if(t.meshes.has(i))return t.meshes.get(i);let a=e.geometry,o;o=e.isLineSegments?X.LINES:e.isLineLoop?X.LINE_LOOP:e.isLine?X.LINE_STRIP:e.isPoints?X.POINTS:e.material.wireframe?X.LINES:X.TRIANGLES;let s={},c={},l=[],u=[],d={uv:`TEXCOORD_0`,uv1:`TEXCOORD_1`,uv2:`TEXCOORD_2`,uv3:`TEXCOORD_3`,color:`COLOR_0`,skinWeight:`WEIGHTS_0`,skinIndex:`JOINTS_0`},f=a.getAttribute(`normal`);f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn(`THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one.`),a.setAttribute(`normal`,this.createNormalizedNormalAttribute(f)));let p=null;for(let e in a.attributes){if(e.slice(0,5)===`morph`)continue;let n=a.attributes[e];if(e=d[e]||e.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(e)&&!e.startsWith(`_`)&&(e=`_`+e),t.attributes.has(this.getUID(n))){c[e]=t.attributes.get(this.getUID(n));continue}p=null;let r=n.array;e===`JOINTS_0`&&!(r instanceof Uint16Array)&&!(r instanceof Uint8Array)?(console.warn(`GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.`),p=Dt.Utils.toTypedBufferAttribute(n,Uint16Array)):(r instanceof Uint32Array||r instanceof Int32Array)&&!e.startsWith(`_`)&&(console.warn(`GLTFExporter: Attribute "${e}" converted to type FLOAT.`),p=Dt.Utils.toTypedBufferAttribute(n,Float32Array));let i=this.processAccessor(p||n,a);i!==null&&(e.startsWith(`_`)||this.detectMeshQuantization(e,n),c[e]=i,t.attributes.set(this.getUID(n),i))}if(f!==void 0&&a.setAttribute(`normal`,f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let n=[],r=[],i={};if(e.morphTargetDictionary!==void 0)for(let t in e.morphTargetDictionary)i[e.morphTargetDictionary[t]]=t;for(let o=0;o<e.morphTargetInfluences.length;++o){let s={},c=!1;for(let e in a.morphAttributes){if(e!==`position`&&e!==`normal`){c||=(console.warn(`GLTFExporter: Only POSITION and NORMAL morph are supported.`),!0);continue}let n=a.morphAttributes[e][o],r=e.toUpperCase(),i=a.attributes[e];if(t.attributes.has(this.getUID(n,!0))){s[r]=t.attributes.get(this.getUID(n,!0));continue}let l=n.clone();if(!a.morphTargetsRelative)for(let e=0,t=n.count;e<t;e++)for(let t=0;t<n.itemSize;t++)t===0&&l.setX(e,n.getX(e)-i.getX(e)),t===1&&l.setY(e,n.getY(e)-i.getY(e)),t===2&&l.setZ(e,n.getZ(e)-i.getZ(e)),t===3&&l.setW(e,n.getW(e)-i.getW(e));s[r]=this.processAccessor(l,a),t.attributes.set(this.getUID(i,!0),s[r])}u.push(s),n.push(e.morphTargetInfluences[o]),e.morphTargetDictionary!==void 0&&r.push(i[o])}s.weights=n,r.length>0&&(s.extras={},s.extras.targetNames=r)}let m=Array.isArray(e.material);if(m&&a.groups.length===0)return null;let h=!1;if(m&&a.index===null){let e=[];for(let t=0,n=a.attributes.position.count;t<n;t++)e[t]=t;a.setIndex(e),h=!0}let g=m?e.material:[e.material],_=m?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let e=0,n=_.length;e<n;e++){let n={mode:o,attributes:c};if(this.serializeUserData(a,n),u.length>0&&(n.targets=u),a.index!==null){let r=this.getUID(a.index);(_[e].start!==void 0||_[e].count!==void 0)&&(r+=`:`+_[e].start+`:`+_[e].count),t.attributes.has(r)?n.indices=t.attributes.get(r):(n.indices=this.processAccessor(a.index,a,_[e].start,_[e].count),t.attributes.set(r,n.indices)),n.indices===null&&delete n.indices}let r=await this.processMaterialAsync(g[_[e].materialIndex],a);r!==null&&(n.material=r),l.push(n)}h===!0&&a.setIndex(null),s.primitives=l,n.meshes||=[],await this._invokeAllAsync(function(t){t.writeMesh&&t.writeMesh(e,s)});let v=n.meshes.push(s)-1;return t.meshes.set(i,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Ot])return;let n;switch(t.array.constructor){case Int8Array:n=`byte`;break;case Uint8Array:n=`unsigned byte`;break;case Int16Array:n=`short`;break;case Uint16Array:n=`unsigned short`;break;default:return}t.normalized&&(n+=` normalized`);let r=e.split(`_`,1)[0];Et[r]&&Et[r].includes(n)&&(this.extensionsUsed[Ot]=!0,this.extensionsRequired[Ot]=!0)}processCamera(e){let t=this.json;t.cameras||=[];let n=e.isOrthographicCamera,r={type:n?`orthographic`:`perspective`};return n?r.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:N.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==``&&(r.name=e.type),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||=[],e=Dt.Utils.mergeMorphTargetTracks(e.clone(),t);let i=e.tracks,a=[],o=[];for(let e=0;e<i.length;++e){let n=i[e],s=ge.parseTrackName(n.name),c=ge.findNode(t,s.nodeName),l=kt[s.propertyName];if(s.objectName===`bones`&&(c=c.isSkinnedMesh===!0?c.skeleton.getBoneByName(s.objectIndex):void 0),!c||!l){console.warn(`THREE.GLTFExporter: Could not export animation track "%s".`,n.name);continue}let u=n.values.length/n.times.length;l===kt.morphTargetInfluences&&(u/=c.morphTargetInfluences.length);let d;n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(d=`CUBICSPLINE`,u/=3):d=n.getInterpolation()===2300?`STEP`:`LINEAR`,o.push({input:this.processAccessor(new O(n.times,1)),output:this.processAccessor(new O(n.values,u)),interpolation:d}),a.push({sampler:o.length-1,target:{node:r.get(c),path:l}})}let s={name:e.name||`clip_`+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,s),n.animations.push(s),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],i=e.skeleton;if(i===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],s=new Float32Array(i.bones.length*16),c=new w;for(let t=0;t<i.bones.length;++t)o.push(n.get(i.bones[t])),c.copy(i.boneInverses[t]),c.multiply(e.bindMatrix).toArray(s,t*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new O(s,16)),joints:o,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||=[],e.pivot!==null)return await this._processNodeWithPivotAsync(e);let i={};if(n.trs){let t=e.quaternion.toArray(),n=e.position.toArray(),r=e.scale.toArray();Lt(t,[0,0,0,1])||(i.rotation=t),Lt(n,[0,0,0])||(i.translation=n),Lt(r,[1,1,1])||(i.scale=r)}else e.matrixAutoUpdate&&e.updateMatrix(),zt(e.matrix)===!1&&(i.matrix=e.matrix.elements);if(e.name!==``&&(i.name=String(e.name)),this.serializeUserData(e,i),e.isMesh||e.isLine||e.isPoints){let t=await this.processMeshAsync(e);t!==null&&(i.mesh=t)}else e.isCamera&&(i.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(i)-1;if(r.set(e,a),e.children.length>0){let t=[];for(let r=0,i=e.children.length;r<i;r++){let i=e.children[r];if(i.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(i);e!==null&&t.push(e)}}t.length>0&&(i.children=t)}return await this._invokeAllAsync(function(t){t.writeNode&&t.writeNode(e,i)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,i=e.pivot,a={},o=e.quaternion.toArray(),s=[e.position.x+i.x,e.position.y+i.y,e.position.z+i.z],c=e.scale.toArray();Lt(o,[0,0,0,1])||(a.rotation=o),Lt(s,[0,0,0])||(a.translation=s),Lt(c,[1,1,1])||(a.scale=c),a.extras={pivot:i.toArray()},e.name!==``&&(a.name=String(e.name)),this.serializeUserData(e,a);let l=t.nodes.push(a)-1;r.set(e,l);let u={},d=[-i.x,-i.y,-i.z];if(Lt(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let t=await this.processMeshAsync(e);t!==null&&(u.mesh=t)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let f=[t.nodes.push(u)-1];if(e.children.length>0){let t=[];for(let r=0,i=e.children.length;r<i;r++){let i=e.children[r];if(i.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(i);e!==null&&t.push(e)}}t.length>0&&(u.children=t)}return a.children=f,await this._invokeAllAsync(function(t){t.writeNode&&t.writeNode(e,a)}),l}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==``&&(r.name=e.name),t.scenes.push(r);let i=[];for(let t=0,r=e.children.length;t<r;t++){let r=e.children[t];if(r.visible||n.onlyVisible===!1){let e=await this.processNodeAsync(r);e!==null&&i.push(e)}}i.length>0&&(r.nodes=i),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new D;t.name=`AuxScene`;for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(t){t.beforeParse&&t.beforeParse(e)});let n=[];for(let t=0;t<e.length;t++)e[t]instanceof D?await this.processSceneAsync(e[t]):n.push(e[t]);n.length>0&&await this.processObjectsAsync(n);for(let e=0;e<this.skins.length;++e)this.processSkin(this.skins[e]);if(e.length===1)for(let n=0;n<t.animations.length;++n)this.processAnimation(t.animations[n],e[0]);else for(let n=0;n<e.length;n++){let r=t.animations[n]||[];for(let t=0;t<r.length;++t)this.processAnimation(r[t],e[n])}await this._invokeAllAsync(function(t){t.afterParse&&t.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Kt=class{constructor(e){this.writer=e,this.name=`KHR_lights_punctual`}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn(`THREE.GLTFExporter: Only directional, point, and spot lights are supported.`,e);return}let n=this.writer,r=n.json,i=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type=`directional`:e.isPointLight?(a.type=`point`,e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type=`spot`,e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn(`THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2.`),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn(`THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1.`),i[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},i[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},qt=class{constructor(e){this.writer=e,this.name=`KHR_materials_unlit`}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let n=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},n[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Jt=class{constructor(e){this.writer=e,this.name=`KHR_materials_clearcoat`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.clearcoatFactor=e.clearcoat,e.clearcoatMap){let t={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(t,e.clearcoatMap),i.clearcoatTexture=t}if(i.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let t={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(t,e.clearcoatRoughnessMap),i.clearcoatRoughnessTexture=t}if(e.clearcoatNormalMap){let t={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(t.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(t,e.clearcoatNormalMap),i.clearcoatNormalTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Yt=class{constructor(e){this.writer=e,this.name=`KHR_materials_dispersion`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let n=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Xt=class{constructor(e){this.writer=e,this.name=`KHR_materials_iridescence`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.iridescenceFactor=e.iridescence,e.iridescenceMap){let t={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(t,e.iridescenceMap),i.iridescenceTexture=t}if(i.iridescenceIor=e.iridescenceIOR,i.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,i.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let t={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(t,e.iridescenceThicknessMap),i.iridescenceThicknessTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Zt=class{constructor(e){this.writer=e,this.name=`KHR_materials_transmission`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.transmissionFactor=e.transmission,e.transmissionMap){let t={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(t,e.transmissionMap),i.transmissionTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},Qt=class{constructor(e){this.writer=e,this.name=`KHR_materials_volume`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,i={};if(i.thicknessFactor=e.thickness,e.thicknessMap){let t={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(t,e.thicknessMap),i.thicknessTexture=t}e.attenuationDistance!==1/0&&(i.attenuationDistance=e.attenuationDistance),i.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},$t=class{constructor(e){this.writer=e,this.name=`KHR_materials_ior`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let n=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},en=class{constructor(e){this.writer=e,this.name=`KHR_materials_specular`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(At)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.specularIntensityMap){let t={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(t,e.specularIntensityMap),i.specularTexture=t}if(e.specularColorMap){let t={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(t,e.specularColorMap),i.specularColorTexture=t}i.specularFactor=e.specularIntensity,i.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},tn=class{constructor(e){this.writer=e,this.name=`KHR_materials_sheen`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.sheenRoughnessMap){let t={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(t,e.sheenRoughnessMap),i.sheenRoughnessTexture=t}if(e.sheenColorMap){let t={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(t,e.sheenColorMap),i.sheenColorTexture=t}i.sheenRoughnessFactor=e.sheenRoughness,i.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},nn=class{constructor(e){this.writer=e,this.name=`KHR_materials_anisotropy`}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.anisotropyMap){let t={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(t,e.anisotropyMap),i.anisotropyTexture=t}i.anisotropyStrength=e.anisotropy,i.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},rn=class{constructor(e){this.writer=e,this.name=`KHR_materials_emissive_strength`}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let n=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},an=class{constructor(e){this.writer=e,this.name=`EXT_materials_bump`}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,i={};if(e.bumpMap){let t={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(t,e.bumpMap),i.bumpTexture=t}i.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=i,r[this.name]=!0}},on=class{constructor(e){this.writer=e,this.name=`EXT_mesh_gpu_instancing`}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,i=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),s=new w,c=new _,l=new de,u=new _;for(let e=0;e<r.count;e++)r.getMatrixAt(e,s),s.decompose(c,l,u),c.toArray(i,e*3),l.toArray(a,e*4),u.toArray(o,e*3);let d={TRANSLATION:n.processAccessor(new O(i,3)),ROTATION:n.processAccessor(new O(a,4)),SCALE:n.processAccessor(new O(o,3))};r.instanceColor&&(d._COLOR_0=n.processAccessor(r.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Dt.Utils={insertKeyframe:function(e,t){let n=.001,r=e.getValueSize(),i=new e.TimeBufferType(e.times.length+1),a=new e.ValueBufferType(e.values.length+r),o=e.createInterpolant(new e.ValueBufferType(r)),s;if(e.times.length===0){i[0]=t;for(let e=0;e<r;e++)a[e]=0;s=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<n)return 0;i[0]=t,i.set(e.times,1),a.set(o.evaluate(t),0),a.set(e.values,r),s=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<n)return e.times.length-1;i[i.length-1]=t,i.set(e.times,0),a.set(e.values,0),a.set(o.evaluate(t),e.values.length),s=i.length-1}else for(let c=0;c<e.times.length;c++){if(Math.abs(e.times[c]-t)<n)return c;if(e.times[c]<t&&e.times[c+1]>t){i.set(e.times.slice(0,c+1),0),i[c+1]=t,i.set(e.times.slice(c+1),c+2),a.set(e.values.slice(0,(c+1)*r),0),a.set(o.evaluate(t),(c+1)*r),a.set(e.values.slice((c+1)*r),(c+2)*r),s=c+1;break}}return e.times=i,e.values=a,s},mergeMorphTargetTracks:function(e,t){let n=[],r={},i=e.tracks;for(let e=0;e<i.length;++e){let a=i[e],o=ge.parseTrackName(a.name),s=ge.findNode(t,o.nodeName);if(o.propertyName!==`morphTargetInfluences`||o.propertyIndex===void 0){n.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw Error(`THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.`);console.warn(`THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead.`),a=a.clone(),a.setInterpolation(d)}let c=s.morphTargetInfluences.length,l=s.morphTargetDictionary[o.propertyIndex];if(l===void 0)throw Error(`THREE.GLTFExporter: Morph target name not found: `+o.propertyIndex);let u;if(r[s.uuid]===void 0){u=a.clone();let e=new u.ValueBufferType(c*u.times.length);for(let t=0;t<u.times.length;t++)e[t*c+l]=u.values[t];u.name=(o.nodeName||``)+`.morphTargetInfluences`,u.values=e,r[s.uuid]=u,n.push(u);continue}let f=a.createInterpolant(new a.ValueBufferType(1));u=r[s.uuid];for(let e=0;e<u.times.length;e++)u.values[e*c+l]=f.evaluate(u.times[e]);for(let e=0;e<a.times.length;e++){let t=this.insertKeyframe(u,a.times[e]);u.values[t*c+l]=a.values[e]}}return e.tracks=n,e},toTypedBufferAttribute:function(e,t){let n=new O(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return n.array.set(e.array),n;for(let t=0,r=e.count;t<r;t++)for(let r=0;r<e.itemSize;r++)n.setComponent(t,r,e.getComponent(t,r));return n}};var Q=e=>document.getElementById(e),sn=e=>[+e.x.toFixed(4),+e.y.toFixed(4),+e.z.toFixed(4)];function cn(e){let t=Q(`photoDlg`),n=Q(`photoStatus`),r=Q(`photoBar`),i=Q(`photoImg`),a=Q(`photoDl`),o=Q(`photoGo`);Q(`photoBtn`).onclick=()=>{t.classList.add(`open`)},Q(`photoClose`).onclick=()=>{t.classList.remove(`open`)};let s=Q(`photoExp`),c=Q(`photoLights`);s.oninput=()=>{Q(`photoExpV`).textContent=s.value},c.oninput=()=>{Q(`photoLightsV`).textContent=parseFloat(c.value).toFixed(1)+`×`};let l=!1;o.onclick=async()=>{if(!l){l=!0,o.disabled=!0,i.style.display=`none`,a.style.display=`none`,r.style.width=`2%`;try{let t=e();n.textContent=`Exporting the scene…`;let o=await new Promise((e,n)=>new Dt().parse(t.group,t=>e(t),n,{binary:!0,onlyVisible:!0,maxTextureSize:2048}));n.textContent=`Uploading ${(o.byteLength/1e6).toFixed(1)} MB…`;let[s,c]=Q(`photoRes`).value.split(`x`).map(Number),l={camera:{eye:sn(t.eye),target:sn(t.target),fov:t.fov},sun:{dir:sn(t.sunDir),day:t.day},hour:t.hour,lights:t.lights,width:s,height:c,samples:parseInt(Q(`photoSamples`).value),exposure:parseFloat(Q(`photoExp`).value),light_scale:parseFloat(Q(`photoLights`).value),fixtures:t.fixtures.map(e=>({a:sn(e.a),b:sn(e.b),dir:sn(e.dir),I:e.I,rad:e.rad,col:[e.col.r,e.col.g,e.col.b],ext:e.ext}))},u=new FormData;u.append(`params`,JSON.stringify(l)),u.append(`scene`,new Blob([o],{type:`model/gltf-binary`}),`scene.glb`);let d=await fetch(`/api/render`,{method:`POST`,body:u}),f=await d.json();if(!d.ok)throw Error(f.error??d.statusText);n.textContent=`Blender is rendering…`,await new Promise((e,t)=>{let o=new EventSource(`/api/jobs/${f.job}/events`);o.addEventListener(`progress`,e=>{let t=JSON.parse(e.data).data;n.textContent=t.step,t.pct&&(r.style.width=t.pct+`%`)}),o.addEventListener(`log`,e=>{let t=JSON.parse(e.data).data;/GPU|CPU only|lights:/.test(t)&&(n.textContent=t.replace(`[blender] `,``).replace(`[render] `,``))}),o.addEventListener(`end`,r=>{o.close();let s=JSON.parse(r.data).data;s.status===`done`?(i.src=s.result.url+`?t=`+Date.now(),i.style.display=`block`,a.href=i.src,a.style.display=`inline-block`,n.textContent=`Done`,e()):t(Error(s.error??`render failed`))}),o.onerror=()=>{o.close(),t(Error(`lost the job stream`))}})}catch(e){n.textContent=`Failed: `+e.message}l=!1,o.disabled=!1}}}var ln=new Set([`steps`,`balcony`]),un=new Set([`closet`,`fridge`,`bookshelf`,`mirror`]),dn=e=>(e.x1-e.x0)*(e.y1-e.y0);function fn(e,t){let n=(e,n,r)=>t.filter(t=>t!==r&&e>t.x0&&e<t.x1&&n>t.y0&&n<t.y1).sort((e,t)=>dn(e)-dn(t))[0];return(e.openings??[]).flatMap(e=>{let r=t.find(t=>t.id===e.room);if(!r||e.type!==`door`||e.leaf===`closed`)return[];let i=e.side??`south`,a=i===`south`||i===`north`,o=i===`south`||i===`west`?1:-1,s=i===`south`?r.y0:i===`north`?r.y1:i===`west`?r.x0:r.x1,c=(a?r.x0:r.y0)+(e.offset??0),l=c+(e.width??900),u=(c+l)/2,d=s-o*300;return[{own:r,other:a?n(u,d,r):n(d,u,r),hor:a,c:s,a:c,b:l,inward:o,leaf:e.leaf===void 0||e.leaf===!0,end:e.hinge===`end`}]})}var pn=Math.PI/180;function mn(e,t,n,r,i){let a=Math.sin(i*pn),o=Math.cos(i*pn),s=e=>{let t=-1e9,i=1e9;for(let[s,c,l,u]of[[n,a,e.x0,e.x1],[r,o,e.y0,e.y1]]){if(Math.abs(c)<1e-6){if(s<l||s>u)return[1e9,-1e9];continue}let e=(l-s)/c,n=(u-s)/c;t=Math.max(t,Math.min(e,n)),i=Math.min(i,Math.max(e,n))}return[t,i]},c=Math.max(0,s(e)[1]);for(let e of t){let[t,n]=s(e);n>=t&&n>0&&(c=Math.min(c,Math.max(0,t)))}return c}function hn(e,t,n,r){let i=t.own===e?t.inward:-t.inward,a=(t.a+t.b)/2,o=i>0?(t.hor?e.y1:e.x1)-t.c:t.c-(t.hor?e.y0:e.x0),s=(e,n)=>t.hor?[e,t.c+i*n]:[t.c+i*n,e],c=t.hor?i>0?0:180:i>0?90:270;if(o<1e3&&t.other&&t.own===e)for(let t of[1900,1600,1300,1e3]){let n=s(a,-t);if(t===1e3||!r(n[0],n[1],e.e))return[n[0],n[1],e.e,c,-.08]}let l=[];if(t.leaf&&t.own===e){let e=t.end?t.b:t.a,n=t.end?-40:40,r=s(e,0),i=s(e+n,t.b-t.a);l.push({x0:Math.min(r[0],i[0]),x1:Math.max(r[0],i[0]),y0:Math.min(r[1],i[1]),y1:Math.max(r[1],i[1])})}let u=n.concat(l),d=o<2600&&dn(e)<9e6,f=Math.max(0,(t.b-t.a)/2-300),p=[];for(let e=-65;e<=65;e+=5)p.push(e);let m=[...s(a,300),e.e,c,-.08],h=-1;for(let t of d?[100,250,400]:[350,550,750,950])for(let n of[0,150,-150,300,-300,600,-600]){if(t>o*.4||Math.abs(n)>f)continue;let[i,l]=s(a+n,t);if(r(i,l,e.e))continue;let g=[];for(let t=-110;t<=110;t+=5)g.push(mn(e,u,i,l,c+t)**2);for(let r of p){let a=(r+110)/5,o=0;for(let e=-8;e<=8;e++)o+=g[a+e]*(1-Math.abs(e)/12);let s=o*(1-t/6e3)*(1-Math.abs(n)/6e3)*(1-Math.abs(r)/400);s>h&&(h=s,m=[i,l,e.e,(c+r+360)%360,d?-.22:-.08])}}return m}function gn(e,t,n){let r=new Map;return e.levels.forEach((e,i)=>{let a=t.filter(t=>t.level===e.name),o=fn(e,a),s=new Set,c=[],l=(e.furniture??[]).flatMap(e=>{let t=a.find(t=>t.id===e.room);if(!t||!e.at||(e.mount??0)>1500||(e.mount??0)+(e.height??(un.has(e.type)?2e3:0))<1550)return[];let n=fe.footprint(e),r=t.x0+e.at[0]-(n.centred?n.ex/2:0),i=t.y0+e.at[1]-(n.centred?n.ey/2:0);return[{x0:r,y0:i,x1:r+n.ex,y1:i+n.ey}]}),u=(e,t)=>{s.has(e)||(s.add(e),c.push(e),ln.has(e.type)||r.set(e.id,hn(e,t,l,n)))};if(i===0){for(let e of o)if(e.own.type===`living`&&(!e.other||ln.has(e.other.type))){u(e.own,e),e.other&&e.hor&&r.set(e.other.id,[(e.a+e.b)/2,e.c-e.inward*2700,e.other.e,e.inward>0?0:180,-.04]);break}}if(!c.length)for(let e of a)e.type===`stair`&&(s.add(e),c.push(e));for(let e=c.shift();e;e=c.shift())for(let t of o)t.own===e&&t.other?u(t.other,t):t.other===e&&u(t.own,t);for(let e of o)u(e.own,e);for(let e of a)e.type===`steps`&&!r.has(e.id)&&e.y1-e.y0<2200&&r.set(e.id,[(e.x0+e.x1)/2,e.y0-1500,e.e,0,-.08])}),r}var $=e=>document.getElementById(e);async function _n(){let e=Ee(),t=new URLSearchParams(location.search).has(`procedural`)?{models:{}}:await ye(`./catalogue.yaml`,e=>Oe(e)),n=$(`c`),a=new i({canvas:n,antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:new URLSearchParams(location.search).has(`test`)});a.setPixelRatio(1),a.shadowMap.enabled=!0,a.shadowMap.autoUpdate=!1,a.shadowMap.type=1,a.toneMapping=6,a.toneMappingExposure=1;let o=new D,s=new he(66,1,.05,2e3),c=new Tt(o,a),l=new Map;async function u(e){let n=Oe(await(await fetch(_e(e))).text()),i=new te,a=new $e(i),o=ct(n,a);lt(n,a,o.fixtures);let s=new r;s.name=`world:`+e,s.add(a.build());let c=new fe(t,i);s.add(await c.build(n,o,o.fixtures));let l=new bt(o.doors,i);s.add(l.group),s.add(Ct(o.curtains));let u=new mt(o.rooms,o.fixtures);return new URLSearchParams(location.search).has(`nopatch`)||u.patchScene(s),{id:e,house:n,mats:i,B:a,lv:o,fb:c,doors:l,lights:u,group:s}}let d=e=>{let t=l.get(e);return t||(t=u(e),l.set(e,t),t.catch(()=>l.delete(e))),t},f=await d(e);o.add(f.group);let m=f.house,h=f.lv,g=f.fb;document.title=m.meta?.name??`House`,$(`hudName`).textContent=m.meta?.name??e,$(`editLink`).href=`./editor.html?layout=`+encodeURIComponent(e);let v=new URLSearchParams(location.search).has(`lineup`);if(v){let e=new r;o.add(e);let t=0;for(let n of g.types)await g.place({type:n,at:[3e4+t%6*2600,-3e4+Math.floor(t/6)*3200],facing:`south`,mount:1200},e,h.fixtures),t++}window.HOUSE={scene:o,camera:s,get lv(){return f.lv},get lights(){return f.lights.counts},get RL(){return f.lights},get mats(){return f.mats},renderer:a,get doors(){return f.doors},get furniture(){return f.fb.stats},tod:c};let y=new Ie(a,new C(1,1,{type:A,samples:4}));y.addPass(new Le(o,s));let b=new Ze(o,s,1,1);b.output=Ze.OUTPUT.Default,b.blendIntensity=.9,b.updateGtaoMaterial({radius:.35,distanceExponent:1.2,thickness:1,distanceFallOff:1,scale:1.1,samples:12,screenSpaceRadius:!1}),b.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,radiusExponent:1,rings:2,samples:12}),y.addPass(b);let x=new ze(new R(1,1),.3,.5,2.6);y.addPass(x),y.addPass(new Ve);let S={x:7350,y:-13e3,z:-120,vz:0,yaw:0,pitch:.06,fly:!1},w={},T={x:0,y:0},E=(e,t,n)=>{let r=-1e9;for(let i of f.B.floors)e>=i.x0&&e<=i.x1&&t>=i.y0&&t<=i.y1&&i.z1<=n+620&&i.z1>r&&(r=i.z1);return r},O=(e,t,n,r=f)=>{for(let i of r.B.solids)if(!(i.z1<=n+460||i.z0>=n+1750)&&e+230>i.x0&&e-230<i.x1&&t+230>i.y0&&t-230<i.y1)return!0;return!1},k=(e,t,n)=>{let r=0;for(let i of f.B.solids)i.z1<=n+460||i.z0>=n+1750||e+230>i.x0&&e-230<i.x1&&t+230>i.y0&&t-230<i.y1&&r++;return r},ee=(e,t,n)=>f.lv.rooms.findIndex(r=>e>=r.x0&&e<=r.x1&&t>=r.y0&&t<=r.y1&&n>=r.e-120&&n<r.top);function j(e){let t=(w.ShiftLeft||w.ShiftRight?3200:1500)*e,n=T.x,r=T.y;(w.KeyW||w.ArrowUp)&&(r+=1),(w.KeyS||w.ArrowDown)&&--r,w.KeyA&&--n,w.KeyD&&(n+=1),w.ArrowLeft&&(S.yaw-=1.8*e),w.ArrowRight&&(S.yaw+=1.8*e);let i=Math.hypot(n,r);i>1&&(n/=i,r/=i);let a=(Math.sin(S.yaw)*r+Math.cos(S.yaw)*n)*t,o=(Math.cos(S.yaw)*r-Math.sin(S.yaw)*n)*t;if(S.fly){S.x+=a,S.y+=o,(w.KeyE||w.Space)&&(S.z+=t),w.KeyQ&&(S.z-=t);return}let s=k(S.x,S.y,S.z);(s&&k(S.x+a,S.y,S.z)<s||!O(S.x+a,S.y,S.z))&&(S.x+=a),s=k(S.x,S.y,S.z),(s&&k(S.x,S.y+o,S.z)<s||!O(S.x,S.y+o,S.z))&&(S.y+=o);let c=E(S.x,S.y,S.z);c>-1e8&&(c>=S.z-5?(S.z+=(c-S.z)*Math.min(1,e*14),S.vz=0):(S.vz+=9810*e,S.z=Math.max(c,S.z-S.vz*e),S.z<=c&&(S.vz=0)))}addEventListener(`keydown`,e=>{if(e.target?.tagName!==`INPUT`){if(w[e.code]=!0,e.code===`KeyF`&&(S.fly=!S.fly,$(`tFly`).checked=S.fly),e.code===`KeyT`&&!e.repeat&&ne(),e.code===`KeyL`){let e=$(`tLight`);e.checked=!e.checked}[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault()}}),addEventListener(`keyup`,e=>{w[e.code]=!1}),addEventListener(`blur`,()=>{for(let e in w)w[e]=!1});let M=$(`tvBtn`),P=()=>{let e=f.fb.swivels[0];e&&(M.textContent=`📺 Move TV · now `+e.label)},ne=()=>{f.fb.swivels.forEach(e=>e.next()),P()};M.onclick=()=>{ne(),M.blur()},P();let F=`ontouchstart`in window||navigator.maxTouchPoints>0;(F||matchMedia(`(pointer:coarse)`).matches)&&document.body.classList.add(`touch`),n.addEventListener(`click`,()=>{F||n.requestPointerLock?.()}),document.addEventListener(`mousemove`,e=>{document.pointerLockElement===n&&(S.yaw+=e.movementX*.0022,S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-e.movementY*.0022)))});let re=$(`joyBase`),ie=$(`joyKnob`),I={on:!1,cal:!1,yaw:0,ty:0,tp:0,off:0},ae=e=>{S.yaw+=e,I.on&&(I.off+=e)},oe=e=>Math.atan2(Math.sin(e),Math.cos(e)),se=new _(0,0,1),ce=new p,le=new de,ue=new de(-Math.SQRT1_2,0,0,Math.SQRT1_2),pe=new de,L=new _,me=()=>screen.orientation?.angle??window.orientation??0;addEventListener(`deviceorientation`,e=>{if(!I.on||e.alpha==null||e.beta==null||e.gamma==null)return;let t=N.degToRad;ce.set(t(e.beta),t(e.alpha),-t(e.gamma),`YXZ`),le.setFromEuler(ce),le.multiply(ue),le.multiply(pe.setFromAxisAngle(se,-t(me()))),L.set(0,0,-1).applyQuaternion(le),I.ty=Math.atan2(L.x,-L.z),I.tp=Math.asin(Math.max(-1,Math.min(1,L.y))),I.cal||(I.cal=!0,I.yaw=I.ty,I.off=S.yaw-I.ty)});let z=$(`gyroBtn`),B=e=>{I.on=e,I.cal=!1,z.classList.toggle(`on`,e),z.textContent=e?`🧭 Gyro on`:`🧭 Gyro off`};z.onclick=async()=>{if(I.on){B(!1);return}let e=window.DeviceOrientationEvent;if(e?.requestPermission)try{if(await e.requestPermission()!==`granted`){z.textContent=`🧭 Permission denied`;return}}catch{z.textContent=`🧭 Not available`;return}else if(!e){z.textContent=`🧭 Not available`;return}B(!0),$(`touchHelp`).classList.add(`gone`)};let ge=$(`menuBtn`),ve=$(`panel`);ge.onclick=()=>{ve.classList.toggle(`open`),ge.classList.toggle(`on`,ve.classList.contains(`open`))};let be={};n.addEventListener(`pointerdown`,e=>{(e.pointerType!==`mouse`||document.pointerLockElement!==n)&&(n.setPointerCapture(e.pointerId),$(`touchHelp`).classList.add(`gone`),e.clientX<innerWidth*.45&&e.pointerType!==`mouse`&&(re.style.left=e.clientX+`px`,re.style.top=e.clientY+`px`,ie.style.transform=``,document.body.classList.add(`joyOn`)),be[e.pointerId]={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,joy:e.clientX<innerWidth*.45&&e.pointerType!==`mouse`})}),n.addEventListener(`pointermove`,e=>{let t=be[e.pointerId];if(t){if(t.joy){let n=(e.clientX-t.ox)/60,r=-(e.clientY-t.oy)/60,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),T.x=n,T.y=r,ie.style.transform=`translate(${n*35}px,${-r*35}px)`}else ae((e.clientX-t.x)*.004),I.on||(S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-(e.clientY-t.y)*.004)));t.x=e.clientX,t.y=e.clientY}});let xe=e=>{be[e.pointerId]?.joy&&(T.x=0,T.y=0,document.body.classList.remove(`joyOn`)),delete be[e.pointerId]};n.addEventListener(`pointerup`,xe),n.addEventListener(`pointercancel`,xe);function Se(e){let t=[],n=e.house.levels[0],r=n?.footprint?V(n.footprint):{x0:0,y0:0,x1:8e3,y1:8e3},i=(r.x0+r.x1)/2;t.push({group:`Outside`,spots:[[`Street`,[i,r.y0-12e3,-120,0,.06]],[`Front`,[i,r.y0-3500,-120,0,.04]],[`Rear garden`,[i,r.y1+2500,-200,180,.05]]]});let a=gn(e.house,e.lv.rooms,(t,n,r)=>O(t,n,r,e));for(let n of e.house.levels){let r=e.lv.rooms.filter(e=>e.level===n.name&&e.type!==`stair`);r.length&&t.push({group:n.name,spots:r.filter(e=>e.type!==`lift`||a.has(e.id)).map(e=>{let t=a.get(e.id);if(t)return[e.label,t];let n=e.y1-e.y0,r=e.x1-e.x0,o=n>2200?e.y0+Math.min(900,n*.3):(e.y0+e.y1)/2;return[e.label,[(e.x0+e.x1)/2,o,e.e,r>n*1.6?(e.x1-e.x0)/2+e.x0>i?270:90:0,-.05]]})})}return t}let H=e=>{S.x=e[0],S.y=e[1],S.z=e[2],S.vz=0,S.yaw=e[3]*Math.PI/180,S.pitch=e[4]??0,I.off=S.yaw-I.yaw,f.doors.settle(U(e[0],e[1],e[2]+1600)),F&&ve.classList.remove(`open`)},we=$(`tp`);function Te(){we.innerHTML=``;for(let e of Se(f)){let t=document.createElement(`select`);t.className=`tpSel`;let n=document.createElement(`option`);n.value=``,n.textContent=e.group,n.disabled=!1,t.appendChild(n),e.spots.forEach((e,n)=>{let r=document.createElement(`option`);r.value=String(n),r.textContent=e[0],t.appendChild(r)}),t.onchange=()=>{let n=parseInt(t.value);isNaN(n)||H(e.spots[n][1]),t.value=``,t.blur()},we.appendChild(t)}}Te(),$(`editBtn`).onclick=()=>{location.href=`./editor.html?layout=`+encodeURIComponent(f.id)};let W=$(`layoutSel`),G=$(`switching`);Ce().then(e=>{W.innerHTML=``;for(let t of e){let e=document.createElement(`option`);e.value=t.id,e.textContent=t.theme&&!t.name.toLowerCase().includes(t.theme.toLowerCase())?`${t.name} · ${t.theme}`:t.name,W.appendChild(e)}W.value=f.id;let t=e.map(e=>e.id).filter(e=>e!==f.id);(async()=>{for(let e of t)await new Promise(e=>setTimeout(e,2500)),await d(e).catch(()=>void 0)})()});async function De(e){if(e!==f.id){W.disabled=!0,G.style.display=l.has(e)?`none`:`flex`;try{let t=await d(e);o.remove(f.group),f=t,o.add(f.group),a.shadowMap.needsUpdate=!0,P(),document.title=f.house.meta?.name??e,$(`hudName`).textContent=f.house.meta?.name??e,$(`editLink`).href=`./editor.html?layout=`+encodeURIComponent(e);let n=new URL(location.href);n.searchParams.set(`layout`,e),history.replaceState(null,``,n),Te()}catch(t){alert(`Could not load layout `+e+`: `+t.message),W.value=f.id}G.style.display=`none`,W.disabled=!1}}W.onchange=()=>De(W.value),cn(()=>{let e=U(S.x,S.y,S.z+1600),t=Math.cos(S.pitch),n=new _(e.x+Math.sin(S.yaw)*t,e.y+Math.sin(S.pitch),e.z-Math.cos(S.yaw)*t);return{group:f.group,fixtures:f.lv.fixtures,eye:e,target:n,fov:s.fov,sunDir:c.sky.material.uniforms.sunPosition.value.clone(),day:c.day,hour:parseFloat(J.value),lights:Y.room}});let K=e=>{let t=Math.floor(e),n=Math.round((e-t)*60);return`${t<10?`0`:``}${t}:${n<10?`0`:``}${n}`},q=0,ke=(e,t=!1)=>{c.set(e,!1),$(`timeV`).textContent=K(e),clearTimeout(q),t?c.updateEnv():q=window.setTimeout(()=>c.updateEnv(),120)},J=$(`time`);J.oninput=()=>ke(parseFloat(J.value)),ke(parseFloat(new URLSearchParams(location.search).get(`t`)??J.value),!0);let Y={room:!0,ext:!0,furn:!0};$(`tLight`).onchange=e=>{Y.room=e.target.checked},$(`tExt`).onchange=e=>{Y.ext=e.target.checked},$(`tFurn`).onchange=e=>{Y.furn=e.target.checked},$(`tFly`).onchange=e=>{S.fly=e.target.checked},$(`tShadow`).onchange=e=>{a.shadowMap.enabled=c.sun.castShadow=e.target.checked,a.shadowMap.needsUpdate=!0,o.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(e=>e.needsUpdate=!0)})},$(`tBloom`).onchange=e=>{Ne=e.target.checked},$(`tAO`).onchange=e=>{b.enabled=e.target.checked},b.enabled=!F;let Ae=e=>{let t=e===`hi`?Math.min(devicePixelRatio,2):e===`lo`?1:Math.min(devicePixelRatio,1.5);a.setPixelRatio(t),y.setPixelRatio(t),y.setSize(n.clientWidth,n.clientHeight),b.setSize(n.clientWidth*t,n.clientHeight*t),x.resolution.set(n.clientWidth*t*.5,n.clientHeight*t*.5)};$(`q`).onchange=e=>Ae(e.target.value),Ae(`mid`);let je=performance.now(),Me=.9,Ne=!0;function Pe(){let e=n.clientWidth,t=n.clientHeight;n.width!==Math.round(e*a.getPixelRatio())&&(a.setSize(e,t,!1),y.setSize(e,t),b.setSize(e*a.getPixelRatio(),t*a.getPixelRatio()),s.aspect=e/t,s.updateProjectionMatrix())}function Fe(e){let t=Math.min(.12,(e-je)/1e3);je=e,I.on&&I.cal&&(I.yaw+=oe(I.ty-I.yaw)*Math.min(1,t*22),S.yaw=I.yaw+I.off,S.pitch+=(Math.max(-1.45,Math.min(1.45,I.tp))-S.pitch)*Math.min(1,t*22)),j(t),Pe();let n=U(S.x,S.y,S.z+1600),r=Math.cos(S.pitch);s.position.copy(n),s.lookAt(n.x+Math.sin(S.yaw)*r,n.y+Math.sin(S.pitch),n.z-Math.cos(S.yaw)*r);let i=ee(S.x,S.y,S.z),o=i>=0?f.lv.rooms[i]:null;$(`room`).textContent=o?`${o.level} · ${o.label}`:S.y<-5200?`Street`:`Outside`;let l=1-c.day;Me+=((o?.95:.95+.5*l)-Me)*Math.min(1,t*2.5),a.toneMappingExposure=Me,f.doors.update(t,s.position),f.fb.tick(e/1e3,t)&&(a.shadowMap.needsUpdate=!0),M.style.display=f.fb.swivels.length?``:`none`,f.group.getObjectByName(`furniture`).visible=Y.furn,f.lights.update(Y.room,Y.ext?l:0);{let e=Math.max(+!!Y.room,Y.ext?l:0,.08);f.mats.emissive.color.setRGB(4*e,3.6*e,2.8*e)}{let e=f.mats.get(`glass`),t=o?0:Y.room?l:0;e.emissive.setRGB(1,.74,.46),e.emissiveIntensity=.8*t,e.opacity=.22+.38*t}x.enabled=Ne&&l>.2,x.threshold=2.6,x.strength=.3,y.render(t),window.WALK_TEST||requestAnimationFrame(Fe)}if(v)H([36500,-41e3,1200,0,-.12]),S.fly=!0;else if(new URLSearchParams(location.search).has(`at`))H(new URLSearchParams(location.search).get(`at`).split(`,`).map(Number));else{let e=Se(f).flatMap(e=>e.spots);H(e[Math.min(e.length-1,parseInt(new URLSearchParams(location.search).get(`tp`)??`0`)||0)][1])}if(window.APP={teleport:H,setTime:ke,frame:()=>Fe(performance.now()),st:S},$(`load`).style.display=`none`,new URLSearchParams(location.search).has(`test`)){window.WALK_TEST=!0;for(let e=0;e<8;e++)Fe(performance.now()+e*60);{let e=document.createElement(`pre`);e.id=`shot`,e.style.display=`none`,e.textContent=n.toDataURL(`image/png`),document.body.appendChild(e)}document.title=`READY `+JSON.stringify({calls:a.info.render.calls,tris:a.info.render.triangles,geos:a.info.memory.geometries,tex:a.info.memory.textures})}else requestAnimationFrame(Fe)}_n().catch(e=>{$(`load`).textContent=`Failed to start: `+(e?.message??e),console.error(e)});