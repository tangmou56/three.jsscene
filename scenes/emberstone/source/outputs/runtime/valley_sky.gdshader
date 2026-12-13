shader_type canvas_item;
render_mode unshaded;
uniform vec3 top;
uniform vec3 horizon;
uniform vec3 ridge;
uniform bool night;
uniform float storm;
void fragment() {
    float h = 1.0 - UV.y;
    vec3 c = mix(top,horizon,smoothstep(0.0,.85,floor(UV.y*16.0)/16.0));
    for(int i=0; i<3; i++){
        float layer = float(i);
        float a = UV.x * SCREEN_PIXEL_SIZE.y / SCREEN_PIXEL_SIZE.x * (5.5+layer*1.5) + layer*3.0;
        float hill = .356-.089*layer+.047*sin(a)+.026*cos(a*2.13)+.009*sin(a*4.42);
        if(h<hill) c=mix(c,ridge,.30+layer*.14);
    }
    vec2 p = floor(FRAGCOORD.xy / 3.0);
    if(night && h>.45 && fract(52.982*fract(dot(p,vec2(.06711,.00584))))>.997) c+=vec3(.52,.55,.54);
    c = mix(c,vec3(dot(c,vec3(.25,.55,.20)))*vec3(.60,.71,.85),storm);
    // The background canvas feeds the HDR world before its filmic tone map.
    COLOR = vec4(pow(c,vec3(2.2)) * .67,1.0);
}
