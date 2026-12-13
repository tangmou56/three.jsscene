shader_type canvas_item;
render_mode unshaded, blend_disabled;

uniform sampler2D screen_tex : hint_screen_texture, filter_nearest, repeat_disable;
uniform sampler2D swatches : filter_nearest, repeat_disable;
uniform float pixel_size = 2.0;
uniform bool stone = false;

vec3 snap_color(vec3 c) {
    int n = textureSize(swatches, 0).y;
    ivec3 p = ivec3(round(clamp(c, 0.0, 1.0) * float(n - 1)));
    return texelFetch(swatches, ivec2(p.x + p.y * n, p.z), 0).rgb;
}

vec3 paint(vec3 c) {
    float l = dot(c, vec3(.25,.6,.15));
    float leaf = smoothstep(.0,.06,c.g-c.r) * smoothstep(-.01,.05,c.g-c.b);
    float warm = smoothstep(.06,.26,c.r-c.g);
    c = mix(vec3(l),c,1.25) + vec3(.065,.09,.125)*(1.0-l)*(1.0-warm);
    c += vec3(-.04,.12,-.04)*leaf;
    if(stone) {
        c = mix(c, vec3(.76,.9,1.13)*(l+.07), (1.0-warm)*(1.0-leaf)*.75);
    }
    return snap_color(c);
}

void fragment() {
    vec2 grid = SCREEN_PIXEL_SIZE * pixel_size;
    vec2 uv = (floor(SCREEN_UV/grid) + .5) * grid;
    vec2 d = grid * .25;
    vec3 samples[4] = vec3[4](
        textureLod(screen_tex, uv-d, 0.0).rgb,
        textureLod(screen_tex, uv+vec2(d.x,-d.y), 0.0).rgb,
        textureLod(screen_tex, uv+vec2(-d.x,d.y), 0.0).rgb,
        textureLod(screen_tex, uv+d, 0.0).rgb
    );
    vec3 avg = (samples[0]+samples[1]+samples[2]+samples[3]) * .25;
    for(int i=0; i<4; i++) samples[i] = paint(mix(samples[i],avg,.35));
    vec3 body = samples[0];
    // A tie goes to the first sample.
    if (samples[0]!=samples[1] && samples[0]!=samples[2] && samples[0]!=samples[3]) {
        if(samples[1]==samples[2] || samples[1]==samples[3]) body = samples[1];
        else if(samples[2]==samples[3]) body = samples[2];
    }
    // Canvas shaders see composited colour only. Ink the dark side of a contrast jump.
    vec2 x = vec2(grid.x,0.0);
    vec2 y = vec2(0.0,grid.y);
    vec3 lighter = max(max(textureLod(screen_tex,uv-x,0.0).rgb,textureLod(screen_tex,uv+x,0.0).rgb),
                       max(textureLod(screen_tex,uv-y,0.0).rgb,textureLod(screen_tex,uv+y,0.0).rgb));
    if(dot(lighter-avg,vec3(.25,.6,.15)) > .22) body = snap_color(body*vec3(.60,.62,.74));
    // Retain soft sky gradients through the filmic pass and keep fire cores warm.
    float air = smoothstep(.28,.53,avg.b) * smoothstep(.0,.10,avg.b-avg.r);
    body = mix(body,avg,.88*air);
    if(avg.r > .92 && avg.g > .80) body = vec3(1.0,.93,.72);
    COLOR = vec4(body,1.0);
}
