export const glass = `
uniform sampler2D screenMap,photo;
uniform float clock, light, heat, zoom;
uniform vec2 res;
varying vec2 v;
const vec2 panel=vec2(1920.,804.);
const vec2 grid=vec2(1600.,670.);
const float TAU=6.2831853;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float dust(vec2 p){
 vec2 id=floor(p);
 vec2 q=fract(p)-.16-.68*vec2(hash(id),hash(id+33.9));
 float size=hash(id-47.);
 return smoothstep(.76,1.,size)*exp(-dot(q,q)*690.);
}
void main(){
 vec2 st=gl_FragCoord.xy/res, xy=st-.5;
 // Very slight radial lens distortion
 vec2 u=(v-.5)*3.+.5+xy*dot(xy,xy)*.012/zoom;
 vec2 plane=(u-.5)*panel;
 vec2 ray=(plane-cameraPosition.xy)/cameraPosition.z;
 vec2 ref=(plane+ray*1080.)/vec2(4000.,2000.)+.5;
 // Out-of-focus status LEDs from the opposing bank, reflected in the glass
 vec2 rackUV=ref*vec2(8.,4.)+.24;
 vec2 g=rackUV*vec2(1.,5.);
 vec2 i=floor(g);
 float salt=hash(i);
 float beat=hash(vec2(salt,floor(clock*(1.5+salt*4.))));
 vec2 cellRef=fract(g)-.5;cellRef.x+=.16*(hash(vec2(i.x,1.))-.5);
 float d=length(cellRef*vec2(6.3,1.5));
 vec3 tone=salt>.97?vec3(.87,.32,.045):vec3(1.,.035,.018);
 float led=(.16+.84*step(.42,beat))*step(.74,salt)*(.4*exp(-d*d*9.)+.4*(1.-smoothstep(.10,.33,d)));
 vec3 reflected=vec3(.07,.15,.19)*(.38+.26*cos(rackUV.x*6.283)) + tone*led*(.29+.59*smoothstep(.17,.5,abs(u.x-.5)));
 reflected+=vec3(.26,.48,.54)*exp(-abs(ref.y-.083*ref.x-.716)*68.)*smoothstep(.2,.74,ref.x);
 reflected*=.65+.33*smoothstep(.14,.5,abs(u.x-.5));
 vec2 cell=u*grid;
 vec2 footprint=fwidth(cell);
 vec2 pitch=1./footprint;
 vec2 p=fract(cell);
 float closeUp=smoothstep(1.06,2.85,zoom);
 // Reconstruct the LCD sample through a lens with finite resolving power.
 vec2 roll=clamp(.47*footprint+.047+.052*dot(xy,xy),.07,.5);
 vec2 edge=p-floor(p+.5);
 vec2 snap=(floor(cell+.5)+smoothstep(-roll,roll,edge)-.5)/grid;
 vec2 sampleUV=mix(u,snap,smoothstep(1.05,2.1,min(pitch.x,pitch.y)));
 vec2 shift=vec2(.14+.045*heat,0.)/grid;
 vec3 core=texture2D(screenMap,sampleUV).rgb;
 vec3 col=vec3(texture2D(screenMap,sampleUV+shift).r,core.g,texture2D(screenMap,sampleUV-shift).b);
 vec2 h=vec2(1.25)/grid;
 vec3 glow=.25*(texture2D(screenMap,u+h).rgb+texture2D(screenMap,u-h).rgb+texture2D(screenMap,u+vec2(h.x,-h.y)).rgb+texture2D(screenMap,u+vec2(-h.x,h.y)).rgb);
 col=clamp((col-.25)*(1.+closeUp*.27)+.25,.015,1.);
 // Striped RGB apertures with a black matrix. Band-limit unresolved carriers.
 float row=smoothstep(1.85,4.7,pitch.y);
 float rgb=smoothstep(2.,6.2,pitch.x);
 vec3 triad=cos(TAU*(p.x-vec3(.1667,.5,.8333)));
 float maskX=.5+.5*cos(TAU*3.*p.x);
 float maskY=.5+.5*cos(TAU*p.y);
 col*=1.+rgb*.43*triad;
 col*=1.+row*(.09-.42*maskY*maskY*maskY);
 col*=1.+smoothstep(5.6,9.,pitch.x)*(.1-.38*maskX*maskX);
 // Faint sensor interference near the Nyquist limit
 float carrier=sin(TAU*(cell.y+.035*cell.x));
 col*=1.+.031*carrier*exp(-pow(abs(pitch.y-1.15)*2.1,2.));
 col+=max(vec3(0.),glow-.06)*.113;
 col+=vec3(.012,.019,.024);
 // Matte black border and the bevel under the cover glass
 vec2 q=abs(plane)-vec2(960.,548.)+5.;
 float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-8.;
 if(sd>6.)discard;
 if(clock<21.52){
 vec2 frame=plane/vec2(1920.,1096.)+.5;
 vec3 lens=texture2D(photo,vec2((1198.+324.*frame.x)/2720.,1.-(861.-185.*frame.y)/1530.)).rgb;
 vec3 boot=texture2D(screenMap,frame).rgb;
 col=mix(lens,boot,smoothstep(18.48,18.72,clock));
 }else if(abs(plane.y)>401.)col=vec3(.043,.062,.074);
 float border=smoothstep(-.6,.6,sd);
 vec3 casing=vec3(.016,.021,.025)+vec3(.069,.082,.093)*exp(-abs(sd-10.)*.44);
 casing+=vec3(.017,.020,.022)*smoothstep(10.,13.,sd);
 col=mix(col,casing,border);
 float fresnel=.92+.55*dot(ray,ray);
 float gleam=.17+.023*heat;
 vec3 spec=reflected*gleam*fresnel*(1.-.56*smoothstep(9.,12.,sd));
 float specks=dust(plane/37.)+.65*dust(plane/19.);
 spec+=specks*(.038+.14*reflected.g);
 col+=spec*(1.-.8*min(1.,col.g));
 col*=1.03-.84*dot(xy,xy);
 float grain=hash(gl_FragCoord.xy+floor(clock*24.))-.5;
 col+=grain*(.025+.01*heat);
 if(clock<17.6&&sd<0.){vec2 exact=plane/vec2(1920.,1096.)+.5;
 vec3 bootShot=texture2D(photo,vec2((1198.+324.*exact.x)/2720.,1.-(861.-185.*exact.y)/1530.)).rgb;
 col=mix(bootShot,col,smoothstep(16.9,17.6,clock));}
 gl_FragColor=vec4(max(vec3(0.),col)*light,1.);
}`;
