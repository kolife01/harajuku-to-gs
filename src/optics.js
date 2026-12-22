import * as T from 'three'
// Based on the Tokyo Station edition’s screen-space shading.
// A small linear HDR pass. Opposing depth samples cancel gradients along flat walls.
export function optics(renderer, low) {
  const size = new T.Vector2()
  const rt = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    samples: low ? 0 : 2,
    depthTexture: new T.DepthTexture(1, 1),
  })
  rt.depthTexture.type = T.UnsignedIntType
  const fx = new T.Scene(),
    eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  // Filter bright texels at quarter resolution. The separable blur keeps the
  // outline of fine lettering legible while fluorescent tubes cast a soft halo.
  const bloomA = new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
  const bloomB = bloomA.clone()
  const vertex = 'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}'
  const small=new T.Scene(), plane=new T.PlaneGeometry(2,2)
  const bright = new T.ShaderMaterial({
    uniforms:{source:{value:rt.texture},size:{value:size}},vertexShader:vertex,
    fragmentShader:`uniform sampler2D source;uniform vec2 size;
      varying vec2 coord;
      void main(){
        vec3 b=vec3(0.);
        for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2){
          vec3 c=texture2D(source,coord+vec2(float(i),float(j))/size).rgb;
          b+=max(min(c,vec3(5.))-vec3(.805),vec3(0.));
        }
        gl_FragColor=vec4(.25*b,1.);
      }`,depthTest:false,depthWrite:false
  })
  const blur=new T.ShaderMaterial({
    uniforms:{source:{value:null},stepUv:{value:new T.Vector2()}},vertexShader:vertex,
    fragmentShader:`uniform sampler2D source;uniform vec2 stepUv;varying vec2 coord;
      void main(){
        vec3 c=.19648*texture2D(source,coord).rgb;
        for(int i=-1;i<=1;i+=2){
          vec2 d=float(i)*stepUv;
          c+=.2969*texture2D(source,coord+d*1.41176).rgb;
          c+=.09447*texture2D(source,coord+d*3.29412).rgb;
          c+=.01038*texture2D(source,coord+d*5.17647).rgb;
        }
        gl_FragColor=vec4(c,1.);
      }`,depthTest:false,depthWrite:false
  })
  const quad = new T.Mesh(plane,bright)
  small.add(quad)
  const material = new T.ShaderMaterial({
    uniforms: {
      frame: { value: rt.texture },
      depths: { value: rt.depthTexture },
      bloom: { value:bloomA.texture },
      size: { value: size },
      
      clip: { value: new T.Vector2() },
    },
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
   varying vec2 coord;
   uniform vec2 size,clip;
   uniform sampler2D frame,depths,bloom;
   
   float linearAt(vec2 uv){
    float z=texture2D(depths,uv).r;
    return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
   }
   float horizon(float a,float r){
    return a*inversesqrt(a*a+r*r)*(1.-smoothstep(.28,1.48,abs(a)/r));
   }
   void main(){
    vec3 col=texture2D(frame,coord).rgb;
    float z=linearAt(coord);
    float shade=0.;

    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int i=0;i<${low?6:12};i++){
      float a=float(i)*2.4+seed*1.3;
      vec2 dir=vec2(cos(a),sin(a))/size;
      float r=float(i+1)/${low?6:12}.;
      vec2 p=dir*(1.22+clamp(size.y*.28/z,4.,35.)*r*r);
      float d=max(.006,length(p*size)*z/size.y);
      float v0=z-linearAt(coord+p),v1=z-linearAt(coord-p);
      shade+=max(0.,horizon(v0,d)+horizon(v1,d)-.026);
    }
    col*=max(.54,1.-shade*${low?.32:.17});
    col+=texture2D(bloom,coord).rgb*.254;
    float fade=smoothstep(4.,100.,z);
    col+=vec3(.019,.021,.025)*fade;
    col*=vec3(1.035,1.012,1.0);
    col=max(vec3(0.),col-vec3(.014,.011,.007));
    col=col*(1.29+.15*col)/(1.+col*.52);
    vec2 d=coord-.5;
    col*=1.06-.56*dot(d,d);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(seed-.5)*.011;
   }`,
  })
  fx.add(new T.Mesh(new T.PlaneGeometry(2, 2), material))
  return function render(world, camera) {
    renderer.getDrawingBufferSize(size)
    if (rt.width !== size.x || rt.height !== size.y) {
      rt.setSize(size.x, size.y)
      bloomA.setSize(Math.max(1,Math.ceil(size.x/4)),Math.max(1,Math.ceil(size.y/4)))
      bloomB.setSize(bloomA.width,bloomA.height)
    }
    material.uniforms.clip.value.set(camera.near, camera.far)
    renderer.setRenderTarget(rt)
    renderer.render(world, camera)
    quad.material=bright
    renderer.setRenderTarget(bloomA)
    renderer.render(small,eye)
    quad.material=blur
    const spread=Math.max(1,size.y/660)
    blur.uniforms.stepUv.value.set(spread/bloomA.width,0)
    blur.uniforms.source.value=bloomA.texture
    renderer.setRenderTarget(bloomB)
    renderer.render(small,eye)
    blur.uniforms.stepUv.value.set(0,spread/bloomA.height)
    blur.uniforms.source.value=bloomB.texture
    renderer.setRenderTarget(bloomA)
    renderer.render(small,eye)
    renderer.setRenderTarget(null)
    renderer.render(fx, eye)
  }
}
