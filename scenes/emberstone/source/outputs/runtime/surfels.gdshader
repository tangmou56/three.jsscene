shader_type spatial;
render_mode cull_disabled;

uniform sampler2D albedo_map : source_color, filter_nearest, repeat_enable, hint_default_white;
uniform vec3 tint = vec3(1.);
uniform vec3 emission = vec3(0.);
uniform float cut = 0.;
uniform float roughness = .85;
varying vec2 disc;

void vertex() {
    disc = VERTEX.xy;
    UV = INSTANCE_CUSTOM.xy;
    vec3 eye = normalize(vec3(MODELVIEW_MATRIX[0].z, MODELVIEW_MATRIX[1].z, MODELVIEW_MATRIX[2].z));
    float rim = 1. - smoothstep(.0,.48,abs(eye.z));
    VERTEX.z -= sign(eye.z)*.48*rim*dot(VERTEX.xy,eye.xy);
}

void fragment() {
    if (dot(disc,disc)>1.) discard;
    vec4 paint = texture(albedo_map,UV);
    if (paint.a<cut) discard;
    ALBEDO = paint.rgb * COLOR.rgb * tint;
    NORMAL = FRONT_FACING ? NORMAL : -NORMAL;
    ROUGHNESS = roughness;
    EMISSION = paint.rgb * emission;
}
