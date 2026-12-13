// 点を四角形のインスタンスで描く手法は Laravel Go ウェルカム画面の地形アニメーション（MIT）を参考にしている

struct Params {
  viewport: vec2f,
  time: f32,
  cell: f32,
  step: f32,
  linesPerAxis: f32,
  pointsPerLine: f32,
  _pad: f32,
  // 配列にしないのは、vgpu の set() が uniform の配列をどう詰めるか確かめていないため
  drop0: vec4f,
  drop1: vec4f,
  drop2: vec4f,
  drop3: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

const RADIUS = 1.1;
const SIZE_VARIATION = vec2f(0.7, 1.4);
const PULSE = 0.15;
// WebGPU が使えないときに残す CSS の格子線（#8882）と色を揃え、環境で見た目が変わらないようにする
const COLOR = vec3f(0.533, 0.533, 0.533);
const WATER = vec3f(0.122, 0.435, 0.471);
const ALPHA = 0.42;

const RIPPLE_SPEED = 90.0;
const RIPPLE_WAVELENGTH = 70.0;
const RIPPLE_PUSH = 6.0;

fn hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}

fn ripple(p: vec2f, center: vec2f, age: f32) -> f32 {
  if (age < 0.0) {
    return 0.0;
  }
  let d = distance(p, center);
  let behind = age * RIPPLE_SPEED - d;
  let front = smoothstep(-12.0, 0.0, behind);
  let trail = exp(-max(behind, 0.0) / (RIPPLE_WAVELENGTH * 1.6));
  let fade = exp(-age * 0.35) * smoothstep(0.0, 0.2, age);
  // 物理的な 1/sqrt(d) だと格子の点がまばらなため中心付近しか揺れて見えず、減衰を緩めている
  let spread = 1.0 / sqrt(1.0 + d / 250.0);
  return sin(behind / RIPPLE_WAVELENGTH * 6.2831) * front * trail * fade * spread;
}

struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) local: vec2f,
  @location(1) color: vec3f,
  @location(2) alpha: f32,
}

@vertex fn vs_main(@builtin(vertex_index) vertex: u32, @builtin(instance_index) instance: u32) -> VertexOut {
  var quad = array<vec2f, 6>(
    vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0),
    vec2f(-1.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0),
  );
  let corner = quad[vertex];

  var out: VertexOut;
  out.local = corner;
  // 頂点シェーダーでは描画を取りやめられないので、描かない点はクリップ空間の外へ出す
  out.position = vec4f(2.0, 2.0, 0.0, 1.0);

  let perAxis = u32(params.linesPerAxis * params.pointsPerLine);
  let horizontal = instance >= perAxis;
  let local = instance % perAxis;
  let line = f32(local / u32(params.pointsPerLine));
  let along = f32(local % u32(params.pointsPerLine));

  var base = vec2f(line * params.cell, along * params.step);
  if (horizontal) {
    base = vec2f(along * params.step, line * params.cell);
  }

  // 交点を縦線と横線の両方で描くと、そこだけ点が重なって濃くなる
  if (horizontal && fract(base.x / params.cell + 0.0001) < 0.001) {
    return out;
  }
  if (base.x > params.viewport.x + params.cell || base.y > params.viewport.y + params.cell) {
    return out;
  }

  let seed = base + select(vec2f(0.0), vec2f(0.37, 0.71), horizontal);
  let phase = hash(seed) * 6.2831;
  let size = mix(SIZE_VARIATION.x, SIZE_VARIATION.y, hash(seed + 19.0));
  let pulseSpeed = 0.8 + hash(seed.yx + 23.0) * 0.8;
  let wave = 0.55 + 0.45 * sin(params.time * 0.8 - (base.x + base.y) * 0.004);
  let pulse = 1.0 + PULSE * wave * sin(params.time * pulseSpeed + phase);

  var drops = array<vec4f, 4>(params.drop0, params.drop1, params.drop2, params.drop3);
  var push = vec2f(0.0);
  var height = 0.0;
  for (var i = 0; i < 4; i++) {
    let h = ripple(base, drops[i].xy, params.time - drops[i].z);
    // 水滴の真上の点で normalize がゼロ除算にならないようにずらす
    push += normalize(base - drops[i].xy + 0.001) * h;
    height += h;
  }

  let swell = abs(height);
  let radius = RADIUS * size * pulse * (1.0 + max(height, 0.0) * 0.6);
  let pos = base + push * RIPPLE_PUSH + corner * radius;

  out.color = mix(COLOR, WATER, clamp(swell * 1.4, 0.0, 1.0));
  out.alpha = ALPHA + clamp(swell, 0.0, 1.0) * 0.3;
  out.position = vec4f(pos.x / params.viewport.x * 2.0 - 1.0, 1.0 - pos.y / params.viewport.y * 2.0, 0.0, 1.0);
  return out;
}

@fragment fn fs_main(in: VertexOut) -> @location(0) vec4f {
  let alpha = (1.0 - smoothstep(0.5, 1.0, length(in.local))) * in.alpha;
  return vec4f(in.color * alpha, alpha);
}
