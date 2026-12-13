extends SceneTree

class Director extends "res://scripts/dungeon/dungeon_director.gd":
	func _hud_state() -> Dictionary:
		var state := super._hud_state()
		state["floor_environment"] = "森林营地" if get_tree().source.get("forest",false) else "烬石地牢"
		return state

	func _setup_environment() -> Environment:
		var env := super._setup_environment()
		var v: Dictionary = get_tree().source.visual
		var light: Dictionary = v.light
		env.ambient_light_color = Color.hex((int(light.hemiSky)<<8)|255)
		env.ambient_light_energy = light.hemiInt * (0.23 if v.weather=="rain" else 0.32)
		env.fog_density = 0.005 if v.weather=="rain" else 0.002
		env.glow_intensity = light.bloom*0.65
		env.adjustment_contrast = 1.01
		env.tonemap_exposure = light.exposure * (0.85 if v.weather=="rain" else 0.97)
		if v.get("valley",false):
			env.background_mode = Environment.BG_CANVAS
			env.background_canvas_max_layer = -100
		return env

	func _on_restart() -> void:
		get_tree().call_deferred("boot")

class MapLevel extends "res://scripts/dungeon/dungeon_level.gd":
	var floors: Array[PackedVector2Array] = []
	var bounds := Rect2()
	var open := {}
	var sides := []
	var flames := []
	var lamps := []
	func monster_floor_polygons() -> Array[PackedVector2Array]:
		return floors
	func arena_rect() -> Rect2:
		return bounds
	func is_clear(pos: Vector3, margin: float) -> bool:
		for offset: Vector2 in [Vector2.ZERO, Vector2.RIGHT, Vector2.LEFT, Vector2.UP, Vector2.DOWN]:
			var p := Vector2(pos.x,pos.z) + offset * margin
			if not open.has(Vector2i((p*2).round())):
				return false
		return true
	func _process(_dt: float) -> void:
		var t := Time.get_ticks_msec()*0.001
		for item in flames:
			var base: Transform3D = item[2]
			var tr := base
			var phase: float = item[3]
			var wave := sin(t*10+phase)
			if item[4]=="spark":
				var age := fposmod(t*(0.75+0.21*sin(phase))+phase,1.0)
				tr.origin.y += (age-0.34)*base.basis.y.y*23.0
				tr.origin.x += age*wave*0.105
				tr.basis = base.basis.scaled(Vector3.ONE*sin(age*PI))
			else:
				var change := Vector3(sin(t*6+phase)*0.19,(wave*0.27+sin(t*17.5+phase*3)*0.17)*(0.52 if item[4]=="wick" else 1.0),wave*0.12)*base.basis.y.y
				tr.basis.y += change
				tr.origin += change*0.46
			item[0].set_instance_transform(item[1],tr)
		for lamp in lamps:
			lamp[0].light_energy = lamp[1]*(1.0+0.08*sin(t*9+lamp[2])+0.05*sin(t*13+lamp[2]))
		var cam := get_viewport().get_camera_3d()
		if cam:
			for side in sides:
				side[0].visible = cam.global_basis.z.dot(side[1]) <= 0.001

var source: Dictionary
var valley_lut: Texture2D

func valley_material(file_name: String) -> ShaderMaterial:
	var shader := Shader.new()
	var folder: String = get_script().resource_path.get_base_dir()
	shader.code = FileAccess.get_file_as_string(folder.path_join(file_name))
	shader.get_shader_uniform_list()
	var mat := ShaderMaterial.new()
	mat.shader = shader
	return mat

func apply_valley(runtime: Node, settings: Dictionary) -> void:
	# Render behind the world. The separate HUD layer keeps its original colours.
	var backdrop := CanvasLayer.new()
	backdrop.layer = -100
	runtime.add_child(backdrop)
	var sky := ColorRect.new()
	backdrop.add_child(sky)
	sky.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	sky.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var bg := valley_material("valley_sky.gdshader")
	for i in 3:
		var color := Color.hex((int(settings.sky[i])<<8)|255)
		bg.set_shader_parameter(["top","horizon","ridge"][i],Vector3(color.r,color.g,color.b))
	bg.set_shader_parameter("night",settings.time=="night")
	bg.set_shader_parameter("storm",0.82 if settings.weather=="rain" else (0.38 if settings.weather=="snow" else 0.0))
	sky.material = bg
	var paint := valley_material("valley.gdshader")
	paint.set_shader_parameter("swatches",valley_lut)
	paint.set_shader_parameter("pixel_size",float(settings.pixel))
	paint.set_shader_parameter("stone",settings.time=="primary")
	runtime.get_node("PixelFilter/Screen").material = paint

func _initialize() -> void:
	source = JSON.parse_string(FileAccess.get_file_as_string(OS.get_cmdline_user_args()[0]))
	call_deferred("boot")

func at(p: Array) -> Vector3:
	return Vector3(p[0],0,p[1])

func boot() -> void:
	paused = false
	if current_scene:
		current_scene.free()
	var runtime := load("res://combat/maze_dungeon.tscn").instantiate() as Node3D
	runtime.set_script(Director)
	var settings: Dictionary = source.visual
	runtime.cam_offset = v3(settings.offset,0)
	runtime.cam_rotate_step_degrees = 45.0
	var level := MapLevel.new()
	level.name = "Level"
	runtime.add_child(level)
	var start := Marker3D.new()
	start.name = "PlayerStart"
	start.position = at(source.start)
	level.add_child(start)
	var spawns := Node3D.new()
	spawns.name = "Spawns"
	level.add_child(spawns)
	for p in source.enemies:
		var enemy := preload("res://scripts/dungeon/monster_spawn.gd").new()
		enemy.name = "Skeleton" + str(spawns.get_child_count())
		enemy.monster_type = "skeleton"
		enemy.position = at(p)
		spawns.add_child(enemy)
	for p in source.chests:
		var item := Marker3D.new()
		item.position = at(p)
		item.name = "item_" + str(level.get_child_count())
		level.add_child(item)
	build_grid(level)
	if source.has("meshes"):
		build_art(level)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-62,-34,0)
	sun.light_color = Color.hex((int(settings.light.keyCol)<<8)|255)
	sun.light_energy = settings.light.keyInt*(0.53 if settings.weather=="rain" else 0.84)
	sun.shadow_enabled = true
	level.add_child(sun)
	root.add_child(runtime)
	current_scene = runtime
	var ratio := clampf(float(source.get("actorScale",1.3)),0.9,1.45)
	# Keep the authored movement and collision footprint in map units.
	for unit in runtime.get_node("Units").get_children():
		var visual: Node3D = unit._player_visual if unit.is_player else unit._monster_visual
		if visual:
			visual.scale *= ratio
			unit._normal_status_height *= ratio
			unit._status.position.y = unit._normal_status_height
			unit._shoulder_y *= ratio
	runtime.get_node("Camera3D").size = settings.span
	var pixel = runtime.get_node("PixelFilter")
	pixel.pixel_size = float(settings.pixel)
	pixel.ui_pixel_size = 1.0
	pixel.quantize_mode = 3 if settings.pixel>1 else 0
	pixel.quantize_strength = 0.19
	if settings.get("valley",false):
		apply_valley(runtime,settings)
	if settings.weather != "clear":
		var effects := Weather.new()
		level.add_child(effects)
		effects.begin(settings,sun,runtime.player)
	var journal: RichTextLabel = runtime.get_node("HUD")._log
	var align_log := func() -> void:
		if journal.position.y < 124:
			journal.position.y = 124
			journal.get_parent().get_child(journal.get_index()-1).position.y = 121
	journal.item_rect_changed.connect(align_log)
	align_log.call()
	var fill := OmniLight3D.new()
	fill.light_color = Color("ffdeb5")
	fill.light_energy = 0.85
	fill.omni_range = 3.8
	fill.position.y = 2.1 * ratio
	runtime.player.add_child(fill)
	print("EMBER_READY units=",runtime.get_node("Units").get_child_count()," at=",start.position," meshes=",level.get_child_count()," floors=",level.floors.size())

func box(body: StaticBody3D, center: Vector3, size: Vector3) -> void:
	var node := CollisionShape3D.new()
	var shape := BoxShape3D.new()
	shape.size = size
	node.shape = shape
	node.position = center
	body.add_child(node)

func build_grid(level: MapLevel) -> void:
	var body := StaticBody3D.new()
	level.add_child(body)
	var edges := {}
	for c in source.cells:
		level.open[Vector2i(c[0],c[1])] = true
	for p: Vector2i in level.open:
		for dir in [Vector2i.UP,Vector2i.DOWN,Vector2i.RIGHT,Vector2i.LEFT]:
			if not level.open.has(p+dir):
				edges[p+dir] = true
		if level.open.has(p+Vector2i.LEFT):
			continue
		var width := 1
		while level.open.has(p+Vector2i.RIGHT*width):
			width += 1
		var a := Vector2(p)*0.5 - Vector2.ONE*0.25
		var b := a + Vector2(width*0.5,0.5)
		var row := Rect2(a,b-a)
		level.bounds = row if level.floors.is_empty() else level.bounds.merge(row)
		level.floors.append(PackedVector2Array([a,Vector2(b.x,a.y),b,Vector2(a.x,b.y)]))
		box(body,Vector3(row.get_center().x,-0.125,row.get_center().y),Vector3(width*0.5,0.25,0.5))
	for p: Vector2i in edges:
		box(body,Vector3(p.x*0.5,1.25,p.y*0.5),Vector3(0.5,2.5,0.5))

func v3(a: Array, i: int) -> Vector3:
	return Vector3(a[i],a[i+1],a[i+2])

func build_discs(level: MapLevel, textures: Array) -> void:
	var total := 0
	var quad := QuadMesh.new()
	quad.size = Vector2(2,2)
	var paint := valley_material("surfels.gdshader")
	for batch in source.discs:
		var data := Marshalls.base64_to_raw(batch.data).to_float32_array()
		var material := paint.duplicate() as ShaderMaterial
		material.set_shader_parameter("tint",v3(batch.tint,0))
		material.set_shader_parameter("emission",v3(batch.emission,0))
		material.set_shader_parameter("cut",batch.cut)
		material.set_shader_parameter("roughness",batch.roughness)
		if batch.map >= 0:
			material.set_shader_parameter("albedo_map",textures[int(batch.map)])
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.use_colors = true
		mm.use_custom_data = true
		mm.mesh = quad
		mm.instance_count = data.size() / 12
		total += mm.instance_count
		for i in mm.instance_count:
			var j := i * 12
			var p := Vector3(data[j],data[j+1],data[j+2])
			var n := Vector3(data[j+4],data[j+5],data[j+6])
			var ref := Vector3.RIGHT if absf(n.y) > 0.97 else Vector3.UP
			var tangent := ref.cross(n).normalized()
			var axes := Basis(tangent,n.cross(tangent),n).scaled(Vector3.ONE*data[j+3])
			mm.set_instance_transform(i,Transform3D(axes,p))
			mm.set_instance_color(i,Color(data[j+9],data[j+10],data[j+11]))
			mm.set_instance_custom_data(i,Color(data[j+7],1.0-data[j+8],0,0))
		var model := MultiMeshInstance3D.new()
		model.multimesh = mm
		model.material_override = material
		level.add_child(model)
		if batch.f != null:
			level.sides.append([model,Vector3(batch.f[0],0,batch.f[1])])
	print("EMBER_SURFELS ",total)

func build_art(level: MapLevel) -> void:
	var textures := []
	for encoded in source.textures:
		var image := Image.new()
		if image.load_png_from_buffer(Marshalls.base64_to_raw(encoded)) != OK:
			return
		textures.append(ImageTexture.create_from_image(image))
	if source.visual.get("valley",false):
		valley_lut = textures[int(source.visual.valleyLut)]
	if source.visual.get("surfels",false) and source.has("discs"):
		build_discs(level,textures)
	for g in source.meshes:
		if g.p.is_empty() or g.instances.is_empty():
			continue
		var array := []
		array.resize(Mesh.ARRAY_MAX)
		var pos := PackedVector3Array()
		var normal := PackedVector3Array()
		var uv := PackedVector2Array()
		var colors := PackedColorArray()
		for i in range(0,g.p.size(),3):
			pos.append(v3(g.p,i))
			if not g.n.is_empty():
				normal.append(v3(g.n,i))
			if not g.c.is_empty():
				colors.append(Color(g.c[i],g.c[i+1],g.c[i+2]))
		for i in range(0,g.uv.size(),2):
			uv.append(Vector2(g.uv[i],1.0-g.uv[i+1]))
		# Three.js uses counterclockwise fronts. Godot uses clockwise fronts.
		var indices := PackedInt32Array()
		for j in range(0,pos.size(),3):
			indices.append_array(PackedInt32Array([j,j+2,j+1]))
		array[Mesh.ARRAY_INDEX] = indices
		array[Mesh.ARRAY_VERTEX] = pos
		if normal.size(): array[Mesh.ARRAY_NORMAL] = normal
		if uv.size(): array[Mesh.ARRAY_TEX_UV] = uv
		if colors.size(): array[Mesh.ARRAY_COLOR] = colors
		var mat := StandardMaterial3D.new()
		mat.vertex_color_use_as_albedo = true
		mat.roughness = 0.36 if source.visual.weather=="rain" and g.get("outdoor",false) else 0.86
		mat.cull_mode = BaseMaterial3D.CULL_DISABLED if g.get("twoSided",false) else BaseMaterial3D.CULL_BACK
		if g.fire:
			mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
			mat.emission_enabled = true
			mat.emission = Color(1.0,0.24,0.02)
			mat.emission_energy_multiplier = 2.3
		if g.map >= 0:
			mat.albedo_texture = textures[int(g.map)]
			mat.texture_filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST
		if g.mask:
			mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
			mat.alpha_scissor_threshold = 0.45
		var mesh := ArrayMesh.new()
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,array)
		mesh.surface_set_material(0,mat)
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.use_colors = true
		mm.mesh = mesh
		mm.instance_count = g.instances.size()
		for i in mm.instance_count:
			var a: Array = g.instances[i]
			mm.set_instance_transform(i,Transform3D(Basis(v3(a,0),v3(a,3),v3(a,6)),v3(a,9)))
			mm.set_instance_color(i,Color(a[12],a[13],a[14]))
			if g.get("motion","")!="":
				level.flames.append([mm,i,mm.get_instance_transform(i),float(i)*3.9+a[9]*7+a[11]*13,g.motion])
		var part := MultiMeshInstance3D.new()
		part.multimesh = mm
		level.add_child(part)
		if g.f != null:
			level.sides.append([part, Vector3(g.f[0],0,g.f[1])])
	for a in source.lights:
		var lamp := OmniLight3D.new()
		lamp.position = v3(a,0)
		lamp.light_color = Color(a[3],a[4],a[5])
		lamp.light_energy = clampf(a[6]*0.26,0.5,4.0)*source.visual.light.fireBoost
		lamp.omni_range = clampf(a[7],1.5,6.5)
		level.add_child(lamp)
		level.lamps.append([lamp,lamp.light_energy,lamp.position.x+lamp.position.z])

class Weather extends Node3D:
	var mode: String
	var outdoor := {}
	var indoor := {}
	var water := {}
	var sun: DirectionalLight3D
	var hero: Node3D
	var base_energy: float
	var timer := 6.5
	var flash := 0.0
	var falling: MultiMesh
	var spray: MultiMesh
	var rings: MultiMesh
	var drops: Array[Vector3] = []
	var hits: Array[Vector4] = []
	var sound := AudioStreamPlayer.new()

	func batch(mesh: Mesh, count: int, color: Color) -> MultiMesh:
		var mat := StandardMaterial3D.new()
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		mat.albedo_color = color
		mat.vertex_color_use_as_albedo = true
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.use_colors = true
		mm.mesh = mesh
		mm.instance_count = count
		mm.visible_instance_count = 0
		var n := MultiMeshInstance3D.new()
		n.multimesh = mm
		n.material_override = mat
		n.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(n)
		return mm

	func begin(options: Dictionary, key: DirectionalLight3D, player: Node3D) -> void:
		mode = options.weather
		for p in options.indoor:
			indoor[Vector2i(p[0],p[1])] = true
		for p in options.outdoor:
			outdoor[Vector2i(p[0],p[1])] = true
		sun = key
		hero = player
		base_energy = sun.light_energy
		for p in options.water:
			water[Vector2i(p[0],p[1])] = true
		var rain := mode=="rain"
		var count := 460 if rain else 360
		var tint := Color(0.52,0.75,1.0,0.46) if rain else (Color("ffad59") if mode=="ash" else Color("ddefff"))
		falling = batch(BoxMesh.new(),count,tint)
		for i in count:
			drops.append(spawn_drop(true))
		falling.visible_instance_count = 0
		if rain:
			spray = batch(BoxMesh.new(),1280,Color(0.74,0.9,1.0,0.85))
			var circle := TorusMesh.new()
			circle.inner_radius = 0.89
			circle.outer_radius = 1.0
			circle.rings = 24
			circle.ring_segments = 5
			rings = batch(circle,640,Color(0.55,0.85,1.0,0.8))
			add_child(sound)
			sound.stream = rumble()
			sound.volume_db = -9

	func spawn_drop(initial: bool) -> Vector3:
		var center := hero.global_position
		var top := 7.0 if mode=="rain" else 17.0
		return Vector3(center.x+randf_range(-17,17),randf_range(0,top) if initial else (0.0 if mode=="ash" else top),center.z+randf_range(-17,17))

	func rumble() -> AudioStreamWAV:
		var stream := AudioStreamWAV.new()
		stream.format = AudioStreamWAV.FORMAT_16_BITS
		stream.mix_rate = 16000
		var raw := PackedByteArray()
		raw.resize(128000)
		var low := 0.0
		for i in 64000:
			var t := float(i)/16000.0
			low = lerpf(low,randf_range(-1,1),0.055+0.17*exp(-t*7))
			var amp := minf(t*28,1.0)*exp(-t*1.12)*(0.78+0.20*cos(t*13))
			raw.encode_s16(i*2,clampi(int(low*amp*52000),-32767,32767))
		stream.data = raw
		return stream

	func put(mm: MultiMesh, idx: int, pos: Vector3, size: Vector3, alpha: float, slant := false) -> void:
		var basis := Basis.from_scale(size)
		if slant:
			basis.y.x = size.y*0.135
			basis.y.z = -size.y*0.065
		mm.set_instance_transform(idx,Transform3D(basis,pos))
		mm.set_instance_color(idx,Color(1,1,1,alpha))

	func _process(dt: float) -> void:
		if not is_instance_valid(hero) or not falling: return
		var rain := mode=="rain"
		var center := hero.global_position
		var camera := get_viewport().get_camera_3d()
		if not camera: return
		var view := camera.global_basis.z
		var slope := Vector2(view.x,view.z)/maxf(0.05,view.y)
		var shown := 0
		for i in drops.size():
			var p := drops[i]
			var f := float(i%23)/23.0
			if rain:
				p += Vector3(-2.3,-12.0-12.0*f,1.08)*dt
			else:
				p += Vector3(sin(p.y+i)*0.6,0.85 if mode=="ash" else -1.6-f,0.2)*dt
			var cell := Vector2i(roundi(p.x*2),roundi(p.z*2))
			var y := -0.36 if water.has(cell) else 0.0
			if p.y<=y or p.y>18 or absf(p.x-center.x)>21 or absf(p.z-center.z)>21:
				if rain and p.y<=y and outdoor.has(cell) and hits.size()<320:
					hits.append(Vector4(p.x,y+0.03,p.z,0))
				p = spawn_drop(false)
			drops[i] = p
			if rain:
				if outdoor.is_empty(): continue
				var length := 0.22+f*0.56
				var steps := ceili(length*(1.0+slope.length())/0.24)
				var visible_here := true
				for n in range(steps+1):
					var h := length*(float(n)/steps-0.5)
					var q := Vector2(p.x+0.135*h,p.z-0.065*h)
					var projected := q-slope*(p.y+h)
					if indoor.has(Vector2i((q*2).round())) or indoor.has(Vector2i((projected*2).round())):
						visible_here = false
						break
				if not visible_here: continue
			put(falling,shown,p,Vector3(0.014+f*0.012,0.22+f*0.56,0.015) if rain else Vector3.ONE*0.042,0.42+0.54*f,rain)
			shown += 1
		falling.visible_instance_count = shown
		if not rain: return
		var sc := 0
		var rc := 0
		for i in range(hits.size()-1,-1,-1):
			var h := hits[i]
			var lake := h.y<0
			h.w += dt
			if h.w>(0.9 if lake else 0.32):
				hits.remove_at(i)
				continue
			hits[i] = h
			var pos := Vector3(h.x,h.y,h.z)
			if lake:
				for lag: float in [0.0,0.2]:
					if h.w<=lag: continue
					var r := 0.06+(h.w-lag)*0.56
					put(rings,rc,pos,Vector3(r,0.17,r),1-h.w)
					rc+=1
			var u := h.w/0.32
			if u<1:
				for j in 4:
					var a := j*PI*0.5+h.x
					put(spray,sc,pos+Vector3(cos(a)*u*0.23,4*u*(1-u)*(0.08+j*0.04),sin(a)*u*0.23),Vector3(0.036,0.062,0.036),1-u)
					sc+=1
		spray.visible_instance_count=sc
		rings.visible_instance_count=rc
		timer -= dt
		if timer<=0:
			timer=randf_range(7,15)
			flash=randf_range(0.85,1.4)
			get_tree().create_timer(randf_range(0.5,1.2)).timeout.connect(sound.play)
		sun.light_energy=base_energy+flash*2.7
		flash=maxf(0,flash-dt*4.8)

