import{P as ie,S as j,U as ce,F as Fe,V as P,W as K,H as q,N as vt,C as tt,a as _e,b as $,A as xt,M as Mt,c as bt,d as Tt,e as wt,L as St,f as _t,g as yt,h as Ct,i as st,j as Rt,k as Et,l as it,m as Pt,n as Ft,o as Le,p as Bt,q as Dt,r as Ut,t as At,u as Lt,v as It,s as J,w as Nt,x as Ot,y as $t,z as Gt,B as zt,D as Ht,E as C,G as kt,I as Be}from"./audio-portfolio-v2.js";import{G as Vt,F as Qt,g as b,c as w,R as De,m as Wt,a as jt,D as Ie}from"./chapters-portfolio-v4.js";const rt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ue extends ie{constructor(e,s){super(),this.textureID=s!==void 0?s:"tDiffuse",e instanceof j?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ce.clone(e.uniforms),this.material=new j({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Fe(this.material)}render(e,s,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ne extends ie{constructor(e,s){super(),this.scene=e,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,s,a){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let l,f;this.inverse?(l=0,f=1):(l=1,f=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,l,4294967295),r.buffers.stencil.setClear(f),r.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Xt extends ie{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Yt{constructor(e,s){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),s===void 0){const a=e.getSize(new P);this._width=a.width,this._height=a.height,s=new K(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:q}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ue(rt),this.copyPass.material.blending=vt,this.clock=new tt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,s){this.passes.splice(s,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const s=this.passes.indexOf(e);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(e){for(let s=e+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const s=this.renderer.getRenderTarget();let a=!1;for(let i=0,r=this.passes.length;i<r;i++){const l=this.passes[i];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),l.needsSwap){if(a){const f=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}Ne!==void 0&&(l instanceof Ne?a=!0:l instanceof Xt&&(a=!1))}}this.renderer.setRenderTarget(s)}reset(e){if(e===void 0){const s=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,s){this._width=e,this._height=s;const a=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(a,i),this.renderTarget2.setSize(a,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(a,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Kt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Z extends ie{constructor(e,s,a,i){super(),this.strength=s!==void 0?s:1,this.radius=a,this.threshold=i,this.resolution=e!==void 0?new P(e.x,e.y):new P(256,256),this.clearColor=new _e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new K(r,l,{type:q}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const n=new K(r,l,{type:q});n.texture.name="UnrealBloomPass.h"+m,n.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(n);const o=new K(r,l,{type:q});o.texture.name="UnrealBloomPass.v"+m,o.texture.generateMipmaps=!1,this.renderTargetsVertical.push(o),r=Math.round(r/2),l=Math.round(l/2)}const f=Kt;this.highPassUniforms=ce.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new j({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new P(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=rt;this.copyUniforms=ce.clone(h.uniforms),this.blendMaterial=new j({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:xt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _e,this.oldClearAlpha=1,this.basic=new Mt,this.fsQuad=new Fe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,s){let a=Math.round(e/2),i=Math.round(s/2);this.renderTargetBright.setSize(a,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(a,i),this.renderTargetsVertical[r].setSize(a,i),this.separableBlurMaterials[r].uniforms.invSize.value=new P(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2)}render(e,s,a,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const l=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let f=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[c].uniforms.direction.value=Z.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Z.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),f=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=l}getSeperableBlurMaterial(e){const s=[];for(let a=0;a<e;a++)s.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new j({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new j({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Z.BlurDirectionX=new P(1,0);Z.BlurDirectionY=new P(0,1);const qt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Jt extends ie{constructor(){super();const e=qt;this.uniforms=ce.clone(e.uniforms),this.material=new bt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Fe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,s,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===St?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_t?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ct?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===st?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Zt=`
float _perm(float x){ return mod((x * 34.0 + 1.0) * x, 289.0); }
float _hash12(vec2 p){
  vec2 i = mod(floor(p), 289.0), f = floor(fract(p) * 97.0);
  return _perm(_perm(_perm(i.x + f.x) + i.y + f.y) + 7.0) / 288.0;
}
float _hash13(vec3 p){
  vec3 i = mod(floor(p), 289.0), f = floor(fract(p) * 97.0);
  return _perm(_perm(_perm(_perm(i.x + f.x) + i.y + f.y) + i.z + f.z) + 7.0) / 288.0;
}
`,re=/fract\(\s*sin\(\s*dot\(\s*([^,()]+),\s*vec2\(\s*127\.1\s*,\s*311\.7\s*\)\s*\)\s*\)\s*\*\s*43758\.5453\s*\)/g,ae=/fract\(\s*sin\(\s*dot\(\s*([^,()]+),\s*vec3\(\s*127\.1\s*,\s*311\.7\s*,\s*74\.7\s*\)\s*\)\s*\)\s*\*\s*43758\.5453\s*\)/g;function es(t){const e=t.shaderSource.bind(t);t.shaderSource=(s,a)=>{if(re.test(a)||ae.test(a)){re.lastIndex=ae.lastIndex=0,a=a.replace(re,"_hash12($1)").replace(ae,"_hash13($1)");const i=[...a.matchAll(/^precision [^;]+;\s*$/gm)].pop(),r=i?i.index+i[0].length:a.indexOf(`
`)+1;a=a.slice(0,r)+`
`+Zt+a.slice(r)}return re.lastIndex=ae.lastIndex=0,e(s,a)}}const he=/[?&]debug\b/.test(location.search),de="cosmic-crumbs",X=t=>(t/1048576).toFixed(0),F={tex:0,buf:0,rb:0,programs:0,get total(){return this.tex+this.buf+this.rb}};he&&(window.__gpu=F);function ts(t){const e=new Map,s=(n,o,u,p,x)=>{let M=e.get(n);M||e.set(n,M={kind:o,parts:new Map,bytes:0}),x&&(M.desc=x);const R=M.parts.get(u)??0;M.parts.set(u,p),M.bytes+=p-R,F[o]+=p-R},a=n=>{const o=e.get(n);o&&(F[o.kind]-=o.bytes,e.delete(n))},i=(n,o,u)=>{switch(n){case t.R8:case t.R8UI:case t.ALPHA:case t.LUMINANCE:return 1;case t.RG8:case t.R16F:case t.LUMINANCE_ALPHA:case t.DEPTH_COMPONENT16:return 2;case t.RGB8:case t.SRGB8:return 3;case t.RGBA8:case t.SRGB8_ALPHA8:case t.RG16F:case t.R32F:case t.DEPTH_COMPONENT24:case t.DEPTH24_STENCIL8:case t.DEPTH_COMPONENT32F:case t.R11F_G11F_B10F:case t.RGB10_A2:return 4;case t.RGB16F:return 6;case t.RGBA16F:case t.RG32F:case t.DEPTH32F_STENCIL8:return 8;case t.RGB32F:return 12;case t.RGBA32F:return 16}const p=o===t.RGBA?4:o===t.RGB?3:o===t.RG?2:1,x=u===t.FLOAT?4:u===t.HALF_FLOAT?2:1;return p*x};let r=t.TEXTURE0;const l=new Map,f=new Map;let c=null;const d=(n,o)=>{var p;const u=(p=t[n])==null?void 0:p.bind(t);u&&(t[n]=(...x)=>o(u,...x))},h=n=>n>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&n<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z?t.TEXTURE_CUBE_MAP:n;d("activeTexture",(n,o)=>(r=o,n(o))),d("bindTexture",(n,o,u)=>(l.set(`${r}:${o}`,u),n(o,u))),d("bindBuffer",(n,o,u)=>(f.set(o,u),n(o,u))),d("bindRenderbuffer",(n,o,u)=>(c=u,n(o,u)));const m=n=>l.get(`${r}:${h(n)}`);d("texImage2D",(n,...o)=>{const[u,p,x]=o;let M,R,B,O;if(o.length>=8)[,,,M,R,,B,O]=o;else{[,,,B,O]=o;const T=o[5];M=(T==null?void 0:T.videoWidth)||(T==null?void 0:T.width)||0,R=(T==null?void 0:T.videoHeight)||(T==null?void 0:T.height)||0}const H=m(u);return H&&s(H,"tex",`${u}:${p}`,M*R*i(x,B,O),p===0&&`${M}x${R} ${i(x,B,O)}B/px${o.length<8?" image":""}`),n(...o)}),d("texImage3D",(n,...o)=>{const[u,p,x,M,R,B,,O,H]=o,T=m(u);return T&&s(T,"tex",`${u}:${p}`,M*R*B*i(x,O,H)),n(...o)}),d("texStorage2D",(n,o,u,p,x,M)=>{const R=m(o);if(R){let B=0;for(let O=0,H=x,T=M;O<u;O++,H=Math.max(1,H>>1),T=Math.max(1,T>>1))B+=H*T*i(p);s(R,"tex","storage",B*(o===t.TEXTURE_CUBE_MAP?6:1),`${x}x${M} ${i(p)}B/px ${u} levels${o===t.TEXTURE_CUBE_MAP?" cube":""}`)}return n(o,u,p,x,M)}),d("texStorage3D",(n,o,u,p,x,M,R)=>{const B=m(o);return B&&s(B,"tex","storage",x*M*R*i(p)*1.33),n(o,u,p,x,M,R)}),d("compressedTexImage2D",(n,...o)=>{const u=m(o[0]),p=o[o.length-1];return u&&(p!=null&&p.byteLength)&&s(u,"tex",`${o[0]}:${o[1]}`,p.byteLength),n(...o)}),d("generateMipmap",(n,o)=>{const u=m(o),p=u&&e.get(u);return p&&!p.parts.has("mips")&&s(u,"tex","mips",Math.round([...p.parts.values()].reduce((x,M)=>x+M,0)/3)),n(o)}),d("bufferData",(n,o,u,p,...x)=>{const M=f.get(o);return M&&s(M,"buf","data",typeof u=="number"?u:(u==null?void 0:u.byteLength)??0),n(o,u,p,...x)}),d("renderbufferStorage",(n,o,u,p,x)=>(c&&s(c,"rb","data",p*x*i(u),`${p}x${x} ${i(u)}B/px`),n(o,u,p,x))),d("renderbufferStorageMultisample",(n,o,u,p,x,M)=>(c&&s(c,"rb","data",x*M*i(p)*Math.max(1,u),`${x}x${M} ${i(p)}B/px x${u} MSAA`),n(o,u,p,x,M))),F.top=(n=15)=>[...e.values()].sort((o,u)=>u.bytes-o.bytes).slice(0,n).map(o=>`${X(o.bytes)}MB ${o.kind} ${o.desc??""}`),d("deleteTexture",(n,o)=>(a(o),n(o))),d("deleteBuffer",(n,o)=>(a(o),n(o))),d("deleteRenderbuffer",(n,o)=>(a(o),n(o))),d("createProgram",n=>(F.programs++,n())),d("deleteProgram",(n,o)=>(F.programs--,n(o)))}let Y=[];const ss=performance.now(),is=()=>{const t=JSON.stringify(Y);try{sessionStorage.setItem(de,t)}catch{}try{localStorage.setItem(de,t)}catch{}};function N(t){he&&(Y.push(`${((performance.now()-ss)/1e3).toFixed(1)}s ${t} · gpu ${X(F.total)}MB p${F.programs}`),Y.length>40&&(Y=Y.slice(-40)),is())}function rs(t){var h;if(!he)return;let e=null;try{e=JSON.parse(sessionStorage.getItem(de)||localStorage.getItem(de)||"null")}catch{}Y=[],N(`start ${innerWidth}x${innerHeight} dpr${devicePixelRatio} ${((h=navigator.userAgent.match(/(iPhone|iPad|Android|Mac OS X|Windows)[^;)]*/))==null?void 0:h[0])??""}`),addEventListener("pagehide",()=>N("exit"));const s="position:fixed;z-index:99999;left:6px;font:10px/1.35 ui-monospace,Menlo,monospace;color:#cfffcf;background:rgba(0,0,0,.72);padding:5px 7px;border-radius:6px;pointer-events:none;white-space:pre;max-width:calc(100vw - 12px);overflow:hidden",a=document.createElement("div");if(a.style.cssText=s+";top:calc(env(safe-area-inset-top) + 64px)",document.body.append(a),e!=null&&e.length&&!/ exit /.test(e[e.length-1])){const m=document.createElement("div");m.style.cssText=s+";bottom:calc(env(safe-area-inset-bottom) + 70px);pointer-events:auto;white-space:pre-wrap;max-height:45vh;overflow:auto;color:#ffd0c8",m.textContent=`LAST SESSION ENDED UNEXPECTEDLY (tap to close)
`+e.slice(-18).join(`
`),m.addEventListener("click",()=>m.remove()),document.body.append(m)}let i=0,r=performance.now(),l=0,f=0,c=performance.now();const d=()=>{const m=performance.now();if(f=Math.max(f,m-c),c=m,i++,m-r>=1e3){l=Math.round(i*1e3/(m-r)),i=0,r=m;const n=t();a.textContent=`${l} fps · worst ${f.toFixed(0)}ms · pr ${n.pr.toFixed(2)}
GPU ${X(F.total)}MB  tex ${X(F.tex)} buf ${X(F.buf)} rb ${X(F.rb)} · prog ${F.programs}
${n.world}${n.gate?" → "+n.gate:""} · t ${n.t.toFixed(1)}
loaded: ${n.loaded}`,f=0}requestAnimationFrame(d)};requestAnimationFrame(d),setInterval(()=>{const m=t();N(`· ${m.world}${m.gate?"→"+m.gate:""} t${m.t.toFixed(1)} ${l}fps`)},3e3)}const _=matchMedia("(max-width: 768px), (pointer: coarse)").matches,as=_?2:4,at=document.getElementById("stage"),v=new Et({canvas:at,antialias:!1,alpha:!1,powerPreference:"high-performance"});he&&ts(v.getContext());it&&es(v.getContext());at.addEventListener("webglcontextlost",()=>N("WEBGL CONTEXT LOST"));v.outputColorSpace=Pt;v.toneMapping=st;v.setClearColor(0,1);v.shadowMap.enabled=!0;v.shadowMap.type=Ft;v.shadowMap.autoUpdate=!1;for(const t of["fromScene","fromCubemap","fromEquirectangular"]){const e=Le.prototype[t];Le.prototype[t]=function(...s){const a=e.apply(this,s);return a.texture.userData.renderTarget=a,a}}const G=new Yt(v,new K(1,1,{type:q,depthBuffer:!1})),y=new Bt(as),ye=new Z(new P(1,1),.35,.5,1),ot=new Ue(Vt);G.addPass(y);G.addPass(new Ue({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      bool bad = any(isnan(c.rgb)) || any(isinf(c.rgb)) || c.r != c.r || c.g != c.g || c.b != c.b;
      gl_FragColor = bad ? vec4(0.0, 0.0, 0.0, 1.0) : vec4(min(c.rgb, vec3(2e4)), c.a);
    }`}));G.addPass(ye);G.addPass(new Jt);G.addPass(ot);const L=new Qt({size:128,strength:_?.012:.018});G.addPass(L);const os=matchMedia("(hover: hover) and (pointer: fine)").matches;L.enabled=os;const ns=[...document.querySelectorAll("#copy .block")].map(t=>({el:t,tin:+t.dataset.in,tout:+t.dataset.out,drift:+(t.dataset.drift||0),driftFrom:t.dataset.driftFrom!=null?+t.dataset.driftFrom:+t.dataset.in,fadeOut:+(t.dataset.fadeOut||.7)})),me=Math.min(window.devicePixelRatio,Be?1.25:1.5),Oe=Math.min(me,_?1:.9),ls=_?40:24;let A=me,$e=0,Ge=0;function W(){var s;const t=window.innerWidth,e=window.innerHeight;if(v.setPixelRatio(A),v.setSize(t,e,!1),G.setPixelRatio(v.getPixelRatio()),G.setSize(t,e),t!==$e||e!==Ge){$e=t,Ge=e;for(const a of w)a.ready&&((s=a.resize)==null||s.call(a,t,e))}}window.addEventListener("resize",W);const pe=Dt(),ze=document.getElementById("loader"),se=new P;se.active=!1;addEventListener("pointermove",t=>{se.set(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight)*2+1),se.active=!0},{passive:!0});document.addEventListener("pointerleave",()=>{se.active=!1});const fs={renderer:v,mobile:_,pointer:se,fluid:L,onProgress:t=>pe.progress(t)};Ut();At();const us=Lt(document.querySelector(".revolve"),t=>.004+1.3*Math.pow(C.smoothstep(t,.02,.4),2.4));It(J);Nt();Ot();$t();ze.querySelector(".begin").addEventListener("click",()=>{ze.classList.contains("ready")&&J.begin()});const nt=_&&Be&&!0,He=1024,cs=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap","bumpMap","lightMap","specularMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","sheenColorMap","sheenRoughnessMap","transmissionMap","thicknessMap","iridescenceMap","displacementMap"];async function ds(t){var a;const e=new Set;t.traverse(i=>{var r;for(const l of[i.material].flat())if(l)for(const f of cs)(r=l[f])!=null&&r.isTexture&&!l[f].isCompressedTexture&&!l[f].isRenderTargetTexture&&e.add(l[f])});const s=new Map;for(const i of e){const r=i.image,l=r==null?void 0:r.width,f=r==null?void 0:r.height;if(!(!l||!f||Math.max(l,f)<=He||!(r instanceof ImageBitmap||r instanceof HTMLImageElement)))try{let c=s.get(r);if(!c){const d=He/Math.max(l,f),h={resizeWidth:Math.max(1,Math.round(l*d)),resizeHeight:Math.max(1,Math.round(f*d)),resizeQuality:"high"};!(r instanceof ImageBitmap)&&i.flipY&&(h.imageOrientation="flipY"),c=await createImageBitmap(r,h),s.set(r,c)}!(r instanceof ImageBitmap)&&i.flipY&&(i.flipY=!1),i.image=c,i.needsUpdate=!0}catch(c){console.warn("[shrink]",c)}}for(const i of s.keys())(a=i.close)==null||a.call(i)}const k=new Map,hs=955*1.5,ke=new P,Ve=_?w.slice(0,1):w,ve=new Map;function oe(t,e){ve.set(t,Math.max(ve.get(t)??0,e));let s=0;for(const a of Ve)s+=ve.get(a)??0;pe.progress(s/Ve.length)}async function ms(t){const e=new Set,s=i=>{i!=null&&i.isTexture&&!i.isRenderTargetTexture&&!e.has(i)&&e.add(i)};s(t.background),s(t.environment),t.traverse(i=>{for(const r of[i.material].flat())if(r){for(const l in r)s(r[l]);if(r.uniforms)for(const l of Object.values(r.uniforms))s(l==null?void 0:l.value)}});let a=0;for(const i of e)v.initTexture(i),++a%4===0&&await new Promise(r=>setTimeout(r,0));if(nt)for(const i of e){const r=i.image;if(r instanceof ImageBitmap){const{width:l,height:f}=r;i.source.data={width:l,height:f},r.close()}}}function z(t){return k.has(t)||(N(`load ${t.id}`),k.set(t,t.load({...fs,onProgress:e=>oe(t,e*.8)}).then(async()=>{var s,a,i;oe(t,.85),(s=t.resize)==null||s.call(t,window.innerWidth,window.innerHeight),t.ready=!1;const e=[[t.scene,t.camera],...((a=t.extraScenes)==null?void 0:a.call(t))??[]].filter(([r])=>r);if(nt)for(const[r]of e)await ds(r);for(const[r,l]of e)if(l&&v.compileAsync){const f=v.getRenderTarget();v.setRenderTarget(y.rtA);const c=v.compileAsync(r,l);v.setRenderTarget(f),await c}oe(t,.95);for(const[r]of e)await ms(r);k.has(t)&&(t.ready=!0,it&&t.scene&&(t.scene.onBeforeRender=(r,l,f)=>{r.getDrawingBufferSize(ke);const c=C.degToRad,d=t.baseYFov??f.fov??50;kt.value=2*(ke.y/hs)*Math.tan(c(d)/2)/Math.tan(c(f.fov??d)/2)}),(i=t.resize)==null||i.call(t,window.innerWidth,window.innerHeight),N(`ready ${t.id}`))}).catch(e=>console.error(`[${t.id}]`,e)).finally(()=>oe(t,1)))),k.get(t)}const le=t=>{t!=null&&t.isTexture&&(t.userData.renderTarget??t).dispose()};function Qe(t){const e=le;t.traverse(s=>{var a,i,r,l,f,c;(a=s.geometry)==null||a.dispose();for(const d of[s.material].flat())if(d){for(const h in d)e(d[h]);if(d.uniforms)for(const h of Object.values(d.uniforms))e(h==null?void 0:h.value);(i=d.dispose)==null||i.call(d)}(r=s.skeleton)==null||r.dispose(),(f=(l=s.getRenderTarget)==null?void 0:l.call(s))==null||f.dispose(),(s.isInstancedMesh||s.isLight)&&((c=s.dispose)==null||c.call(s))})}function ps(t){var a,i;if(!t.ready)return;t.ready=!1,(a=t.ac)==null||a.abort();for(const[r]of[[t.scene],...((i=t.extraScenes)==null?void 0:i.call(t))??[]])r&&(Qe(r),le(r.environment),le(r.background));const e=new Set,s=(r,l)=>{if(!(!r||typeof r!="object"||e.has(r)||l>2||r.isWebGLRenderer||r.isCamera)){if(e.add(r),r.isTexture)le(r);else if(r.isWebGLRenderTarget||r.isMaterial||r.isBufferGeometry)r.dispose();else if(r.isObject3D)Qe(r);else if(Array.isArray(r))for(const f of r)s(f,l+1);else if(Object.getPrototypeOf(r)===Object.prototype)for(const f of Object.values(r))s(f,l+1)}};for(const r of Object.values(t))s(r,0);t.scene=null,t.camera=null,t.camPose=null,k.delete(t),N(`free ${t.id}`)}let xe=!1,te=1;async function gs(){var a;if(!_||xe||!ee||Q)return;const t=b.find(i=>g>i.from+.001&&g<i.to-.001);if(t){for(const i of[S(t.from),S(t.to-.001),t.via])i&&!i.ready&&!k.has(i)&&z(i);return}const e=w.indexOf(S(g)),s=(Be?[e,e+te]:[e,e+te,e-te]).map(i=>w[i]).filter(Boolean);for(const i of b)i.via&&s.includes(S(i.from))&&s.includes(S(i.to-.001))&&s.splice(2,0,i.via);(a=w[e])!=null&&a.carry&&w[e].prev&&!s.includes(w[e].prev)&&s.push(w[e].prev);for(const i of[...w,...ge])i.ready&&!s.includes(i)&&ps(i);xe=!0;try{for(const i of s)if(!(i.ready||k.has(i))&&(await z(i),w.indexOf(S(g))!==e||ft))break}finally{xe=!1}}const S=t=>w.find(e=>t>=e.start&&t<e.end)??w[w.length-1];W();let ee=!1;const ge=[...new Set(b.map(t=>t.via).filter(Boolean))];function vs(){var l;if(ee)return;const t=v.getRenderTarget(),e=[...w,...ge].filter(f=>f.ready&&f.scene&&f.camera),s=[y.rtA,y.rtB,y.rtM],a=L.amount;L.amount=1;const i=v.render;v.render=function(f,c){const d=[];f.traverse(h=>{h.frustumCulled&&(h.frustumCulled=!1,d.push(h))});try{i.call(this,f,c)}finally{for(const h of d)h.frustumCulled=!0}},e.forEach((f,c)=>{var d;try{f.start>=80&&f.update(Math.max(0,(f.arriveFrom??f.start)-f.start),1/60),L.renderMask(v,f),v.shadowMap.needsUpdate=!0,v.setRenderTarget(s[c%3]),v.clear(),v.render(f.scene,f.camera),(d=f.renderExtra)==null||d.call(f,v)}catch(h){console.warn(`[rehearse ${f.id}]`,h)}}),L.amount=a;const r=new K(4,4,{type:q});for(const f of b){const c=S(f.from),d=S(f.to-.001);if(!(!(c!=null&&c.ready)||!(d!=null&&d.ready)))for(const[h,m]of[[c,d],[d,c]])try{v.shadowMap.needsUpdate=!0,Object.assign(y,{a:h,b:m,m:(l=f.via)!=null&&l.ready?f.via:null,p:.5,all:!0}),y.render(v,r)}catch(n){console.warn(`[rehearse gate ${c.id} → ${d.id}]`,n)}}y.b=null,y.m=null,y.all=!1,r.dispose(),v.render=i,v.setRenderTarget(t)}const xs=[...w,...ge],lt=_?z(w[0]):null,Ms=_?null:Promise.all(w.slice(0,2).map(z)),bs=_?lt.then(()=>W()):Promise.all(xs.map(z)).then(()=>{W(),vs()});Promise.race([bs,(_?lt:Ms).then(()=>new Promise(t=>setTimeout(t,15e3)))]).catch(console.error).then(()=>{W(),pe.ready()});pe.begun.then(()=>{ee=!0,document.body.classList.add("show-hint")});let g=0,I=0,U=0,Me=0,ft=null;
// The journey is a virtual timeline, so native scroll restoration cannot restore it.
const resumeParams=new URLSearchParams(location.search);
const wantsResume=resumeParams.get("resume")==="1"||performance.getEntriesByType("navigation")[0]?.type==="back_forward";
window.addEventListener("pagehide",()=>{try{
 sessionStorage.setItem("arun.journey",JSON.stringify({time:g,world:J.world,started:ee}));
}catch{}});
pe.begun.then(()=>{
 if(!wantsResume)return;
 let saved;try{saved=JSON.parse(sessionStorage.getItem("arun.journey")||"null")}catch{}
 const chapter=De[["profile","experience","skills","freelance","projects","contact"].indexOf(resumeParams.get("chapter"))];
 const target=Number.isFinite(saved?.time)?C.clamp(saved.time,0,ut):(chapter?.at??0);
 g=I=Me=target;U=0;E=null;
 if(saved?.world)J.place(saved.world);
 history.replaceState(null,"",location.pathname);
});
if(wantsResume){
 const begin=ze.querySelector(".begin");
 const start=()=>{if(ze.classList.contains("ready")){observer.disconnect();begin.click();}};
 const observer=new MutationObserver(start);
 observer.observe(ze,{attributes:true,attributeFilter:["class"]});start();
}
const Ts=1/110,ut=b[b.length-1].scrubTo??b[b.length-1].to,Ae=b.filter(t=>t.scrubTo==null).map(t=>t.to);let Ce=0,V=null;const ct=(t,e=0)=>b.findIndex(s=>t+e*1e-4>s.from&&t+e*1e-4<s.to),We=document.getElementById("veil");let Q=!1;async function dt(t){if(Q||ft||!ee)return;document.body.classList.remove("show-hint");const e=De[t].at,s=S(e);Q=!0,J.jump(s.id),We.classList.add("on"),await Promise.all([z(s),new Promise(a=>setTimeout(a,650))]),g=I=e,U=0,V=Ae.includes(e)?e:null,We.classList.remove("on"),Q=!1}const ws=t=>{let e=0;return De.forEach((s,a)=>{t>=s.from&&(e=a)}),e},Ss=Gt(De.map(t=>t.label),dt);zt(dt);function ht(t,e=!1){if(t&&(te=Math.sign(t)),Q||!ee&&!e||performance.now()<Ce)return;t>0&&document.body.classList.remove("show-hint");const s=Math.sign(t);if(!s||E)return;if(ct(g,s)>=0)return Ye(s);const a=C.clamp(I+t*Ts,0,ut);if(b.some(i=>s>0?g<i.from&&a>=i.from:g>i.to&&a<=i.to))return Ye(s);I=a}const je=[0,b[0].to,...Ae];let E=null,Xe=-1e9;const be=(t,e)=>(t*t*t-2*t*t+t)*e+(3*t*t-2*t*t*t);function _s(t,e){const s=Math.min(t,e),a=Math.max(t,e);let i=0,r=0;for(const l of b){const f=Math.max(s,l.from),c=Math.min(a,l.to);c>f&&(i+=l.dur*.8*(c-f)/(l.to-l.from),r+=c-f)}return C.clamp(i+(a-s-r)*.25,1.2,7)*1e3}function mt(t){if(t==null||Math.abs(t-g)<.01)return;const e=_s(g,t),s=C.clamp(Math.abs(U)*e/1e3/Math.abs(t-g),1,2.5);E={from:g,to:t,start:performance.now(),dur:e,m0:s},document.body.classList.remove("show-hint")}function Ye(t){const e=b[ct(g,t)]??(t>0?b.find(s=>s.from>=g-.001):[...b].reverse().find(s=>s.to<=g+.001));e&&mt(t>0?e.to:e.from)}function pt(t){Q||!ee||E||(te=t,mt(t>0?je.find(e=>e>g+.05):[...je].reverse().find(e=>e<g-.05)))}window.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY*(t.deltaMode===1?16:t.deltaMode===2?window.innerHeight:1),s=performance.now();if((t.deltaMode!==0||Math.abs(t.wheelDeltaY??0)>=120&&t.wheelDeltaY%120===0&&!t.deltaX)&&s-Xe>600){e&&pt(Math.sign(e));return}Xe=s,ht(e)},{passive:!1});let fe=null;window.addEventListener("touchstart",t=>{var e;fe=((e=t.touches[0])==null?void 0:e.clientY)??null},{passive:!0});window.addEventListener("touchmove",t=>{if(fe==null)return;const e=t.touches[0].clientY;Ht.held||ht((fe-e)*2.2),fe=e,t.cancelable&&t.preventDefault()},{passive:!1});window.addEventListener("keydown",t=>{var s,a;const e={ArrowDown:1,PageDown:1," ":1,ArrowUp:-1,PageUp:-1};e[t.key]!=null&&!((a=(s=t.target).closest)!=null&&a.call(s,"button, a, input, textarea, select, [contenteditable]"))&&(t.preventDefault(),pt(e[t.key]))});const gt=new Map,Re=t=>_&&(t!=null&&t.phonePR)?Math.min(window.devicePixelRatio,t.phonePR):me;function ys(t,e){const s=S(g),a=t?Math.min(A,me):gt.get(s)??Re(s);Math.abs(a-A)>.02&&(A=a,W(),Pe=e,N(`pixel ratio ${a.toFixed(2)}`))}const Ee=new tt,Ke={liquid:new $(1,0,0),sparkle:new $(0,1,0),marble:new $(0,0,1)},Te=t=>Ke[t==null?void 0:t.hover]??Ke.liquid,qe=new $,D={ms:0,interval:16.7};function Cs(t,e,s,a,i,r,l,f){var u,p,x,M;const c=t.aEnd??.55,d=t.bFrom??.35,h=Math.min(a/c,1),m=Math.max((a-d)/(1-d),0),n=e.exitTo??e.end;e.update(C.lerp(t.from,n,h)-e.start,l,C.lerp(t.aFrom??t.from,n,h)-e.start),s.update(C.lerp(s.arriveFrom??s.start,t.to,m)-s.start,l),(u=e.idle)==null||u.call(e,l,0),(p=s.idle)==null||p.call(s,l,0),(x=e.gateOut)==null||x.call(e,h,i),(M=s.gateIn)==null||M.call(s,m,a,t.to-s.start);const o=C.smoothstep(a,t.mixFrom??.35,t.mixTo??.65);return t.via&&(z(t.via),t.via.ready&&t.via.update(C.clamp((a-(t.viaFrom??.36))/((t.viaTo??.88)-(t.viaFrom??.36)),0,1))),y.m=t.via??null,y.p=a,y.mix.uniforms.uFx.value=t.fx,y.mix.uniforms.uTint.value.set(t.tint??"#ffffff"),y.mix.uniforms.uTime.value=Ee.elapsedTime,o}let we=!1,Je=-1,ue=null,ne=0,Ze=performance.now(),Pe=0,et=0,Se=!1;const Rs=()=>{var f,c,d;const t=performance.now(),e=Math.min(Ee.getDelta(),.1);ne++,_&&ne%20===0&&gs(),ne%3===0&&(v.shadowMap.needsUpdate=!0);const s=we;if(s||_&&k.size)et=t+1500,Se=!1;else if(document.visibilityState==="visible"&&t>et&&(D.interval+=(t-Ze-D.interval)*.05,t-Pe>1200&&ne>90)){const h=D.interval>ls?A*.85:D.interval<13&&!Se?A*1.08:A,m=S(g),n=C.clamp(h,Math.min(Re(m),_?(m==null?void 0:m.phoneMinPR)??Oe:Oe),Re(m));Math.abs(n-A)>.02&&(Se||(Se=n<A),A=n,_&&gt.set(m,n),W(),Pe=t,N(`pixel ratio ${A.toFixed(2)}`))}Ze=t,_&&ys(s,t);let a,i=null,r=0;{if(E){const o=Math.min((performance.now()-E.start)/E.dur,1),u=E.to-E.from;g=I=E.from+u*be(o,E.m0),U=o<1?u*(be(Math.min(o+.01,1),E.m0)-be(o,E.m0))/(.01*E.dur/1e3):0,o>=1&&(E=null,g=I,Ce=performance.now()+700)}else{g!==Me&&(U=0);const o=4.5,u=g-I,p=Math.exp(-o*e),x=U+o*u;g=C.clamp(I+(u+x*e)*p,0,ut),U=(U-o*x*e)*p}const h=Ae.find(o=>Math.abs(g-o)<.03&&I===o);h!=null&&V!==h?(g=h,U=0,V=h,Ce=performance.now()+900):h==null&&Math.abs(g-(V??-1))>.03&&(V=null),Me=g,a=S(g);const m=b.findIndex(o=>g>o.from+.001&&g<o.to-.03),n=b[m];if(m!==Je&&(Je=m,n&&N(`gate ${S(n.from).id} → ${S(n.to-.001).id}`)),n){const o=S(n.from),u=S(n.to-.001);if(z(o),z(u),!o.ready||!u.ready)g=I=U>=0?n.from:n.to,U=0,Me=g,E=null,a=S(g);else{we||J.gate(n,U>=0?1:-1,(U>=0?u:o).id);const p=(g-n.from)/(n.to-n.from);a=o,i=u,r=Cs(n,o,u,p,p,1,e)}}we=!!i,!i&&a.ready&&(a.update(g-a.start,e),V!=null&&((f=a.idle)==null||f.call(a,e)))}for(const h of ns){const m=C.clamp((h.tout-g)/h.fadeOut,0,1),n=Math.min(C.clamp((g-h.tin)/.7,0,1),m*m*(3-2*m));h.el.style.setProperty("--o",n.toFixed(3)),h.el.style.setProperty("--x",(1-m).toFixed(3)),h.drift&&h.el.style.setProperty("--dy",`${(-h.drift*C.smoothstep(g,h.driftFrom,h.tout)).toFixed(2)}vh`);const o=n>.001;o&&!h.on&&!Q&&J.reveal(),h.on=o,h.el.classList.toggle("on",o)}us(C.clamp((g-b[1].from)/(b[1].to-b[1].from),0,1));const l=r>.5?i:a;if(document.body.classList.toggle("light-ui",!!((c=l==null?void 0:l.lightUI)!=null&&c.call(l,g))),Ss(ws(g)),J.frame(e,l==null?void 0:l.id,I-g),document.body.classList.toggle("scrubbing",V==null),ue=i,a!=null&&a.ready){y.a=a,y.b=i;const h={...Ie,...typeof a.grade=="function"?a.grade():a.grade},m=i?{...Ie,...typeof i.grade=="function"?i.grade():i.grade}:h,n=Wt(h,m,r);ye.strength=n.bloom,ye.threshold=n.bloomThreshold;const o=C.lerp(a.calm?0:1,i?i.calm?0:1:a.calm?0:1,r);L.amount+=(o-L.amount)*(1-Math.exp(-e*3)),qe.lerpVectors(Te(a),Te(i||a),r),L.mode.lerp(qe,1-Math.exp(-e*3)),L.enabled&&L.renderMask(v,r>.5&&i?i:a),jt(ot.uniforms,n,Ee.elapsedTime);const u=performance.now();G.render(e),D.render=(D.render??0)+(performance.now()-u-(D.render??0))*.1,D.calls=v.info.render.calls,D.tris=v.info.render.triangles,D.programs=(d=v.info.programs)==null?void 0:d.length}else v.setRenderTarget(null),v.clear();D.ms+=(performance.now()-t-D.ms)*.1};v.setAnimationLoop(Rs);rs(()=>({pr:A,t:g,world:S(g).id,gate:ue==null?void 0:ue.id,loaded:[...w,...ge].filter(t=>t.ready).map(t=>t.id).join(" ")}));
