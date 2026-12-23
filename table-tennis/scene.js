/* مشهد الطاولة ثلاثي الأبعاد: تبادل كرات متواصل. TTScene.start(canvas) */
(function () {
'use strict';
var S = window.TTScene = { smash: function () {} };
S.start = function (cv) {
  var T = window.THREE; if (!T) return false;
  var R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  var BG = 0x1f0611, sc = new T.Scene(); sc.background = new T.Color(BG); sc.fog = new T.Fog(BG, 5.5, 13);
  var cam = new T.PerspectiveCamera(36, 1, .1, 40), Y = .76, r = .034;

  /* الأرضية */
  var floor = new T.Mesh(new T.CircleGeometry(14, 48), new T.MeshStandardMaterial({ color: 0x4a1029, roughness: .55, metalness: .15 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  /* سطح الطاولة: عنابي نهضة بخطوط بيضاء والشعار على كل نصف */
  var c = document.createElement('canvas'); c.width = 2048; c.height = 1140; var x = c.getContext('2d');
  function paint(img) {
    x.fillStyle = '#7a1c42'; x.fillRect(0, 0, 2048, 1140); x.strokeStyle = '#fff'; x.lineWidth = 30; x.strokeRect(15, 15, 2018, 1110); x.lineWidth = 7; x.beginPath(); x.moveTo(0, 570); x.lineTo(2048, 570); x.stroke();
    if (img) [[512, -1], [1536, 1]].forEach(function (p) { x.save(); x.translate(p[0], 570); x.rotate(p[1] * -Math.PI / 2); x.fillStyle = '#7a1c42'; x.fillRect(-200, -150, 400, 300); x.globalAlpha = .92; x.drawImage(img, -186, -135, 372, 270); x.restore(); });
  }
  paint(); var tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  var im = new Image(); im.onload = function () { paint(im); tx.needsUpdate = true; if (still) draw(); }; im.src = '../lib/logo-light.png';
  var side = new T.MeshStandardMaterial({ color: 0x5c1431, roughness: .6 });
  var top = new T.Mesh(new T.BoxGeometry(2.74, .035, 1.525), [side, side, new T.MeshStandardMaterial({ map: tx, roughness: .62 }), side, side, side]);
  top.position.y = Y - .0175; top.castShadow = top.receiveShadow = true; sc.add(top);
  var leg = new T.MeshStandardMaterial({ color: 0x120309, roughness: .4, metalness: .6 });
  [[-1, -.6], [-1, .6], [1, -.6], [1, .6]].forEach(function (p) { var m = new T.Mesh(new T.BoxGeometry(.05, Y, .05), leg); m.position.set(p[0], Y / 2 - .02, p[1]); m.castShadow = true; sc.add(m); });
  /* الشبكة */
  var nc = document.createElement('canvas'); nc.width = 512; nc.height = 48; var n = nc.getContext('2d'); n.strokeStyle = 'rgba(255,255,255,.5)'; for (var i = 0; i <= 512; i += 6) { n.beginPath(); n.moveTo(i, 0); n.lineTo(i, 48); n.stroke(); } for (i = 0; i <= 48; i += 6) { n.beginPath(); n.moveTo(0, i); n.lineTo(512, i); n.stroke(); } n.fillStyle = '#fff'; n.fillRect(0, 0, 512, 7);
  var net = new T.Mesh(new T.PlaneGeometry(1.83, .1525), new T.MeshBasicMaterial({ map: new T.CanvasTexture(nc), transparent: true, side: T.DoubleSide, depthWrite: false }));
  net.rotation.y = Math.PI / 2; net.position.y = Y + .076; sc.add(net);
  [-.915, .915].forEach(function (z) { var m = new T.Mesh(new T.CylinderGeometry(.012, .012, .2, 10), leg); m.position.set(0, Y + .06, z); sc.add(m); });

  /* الكرة وأثرها */
  var ball = new T.Mesh(new T.SphereGeometry(r, 24, 18), new T.MeshStandardMaterial({ color: 0xff8a3a, emissive: 0xff6a1a, emissiveIntensity: .55, roughness: .4 })); ball.castShadow = true; sc.add(ball);
  var N = 26, tr = new T.InstancedMesh(new T.SphereGeometry(r, 10, 8), new T.MeshBasicMaterial({ color: 0xffa25e, transparent: true, opacity: .16, depthWrite: false, blending: T.AdditiveBlending }), N), hist = [], M = new T.Matrix4(); tr.frustumCulled = false; sc.add(tr);
  var rings = [0, 1, 2].map(function () { var m = new T.Mesh(new T.RingGeometry(.9, 1, 40), new T.MeshBasicMaterial({ color: 0xffd9b0, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = Y + .003; m.userData.t = 9; sc.add(m); return m; }), ringI = 0;
  /* المضارب */
  function paddle(col) {
    var g = new T.Group(), wood = new T.MeshStandardMaterial({ color: 0xd9b27a, roughness: .6 });
    var b = new T.Mesh(new T.CylinderGeometry(.085, .085, .012, 40), wood); g.add(b);
    [[.008, col], [-.008, col]].forEach(function (q) { var f = new T.Mesh(new T.CylinderGeometry(.082, .082, .005, 40), new T.MeshStandardMaterial({ color: q[1], roughness: .55 })); f.position.y = q[0]; g.add(f); });
    var h = new T.Mesh(new T.BoxGeometry(.11, .022, .03), wood); h.position.x = -.13; g.add(h);
    g.children.forEach(function (m) { m.castShadow = true; }); g.scale.setScalar(1.35); var o = new T.Group(); g.rotation.set(0, 0, Math.PI / 2); g.rotation.order = 'YXZ'; o.add(g); sc.add(o); return o;
  }
  var pad = [paddle(0x99daee), paddle(0xe3d2aa)];
  /* الإضاءة */
  sc.add(new T.HemisphereLight(0xffd9e6, 0x3a0c20, 1.5));
  var key = new T.SpotLight(0xfff1dc, 30, 12, .55, .55, 1.6); key.position.set(.6, 5, .8); key.target = top; key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.near = 2; key.shadow.camera.far = 8; key.shadow.radius = 5; key.shadow.bias = -.0004; sc.add(key);
  var rim = new T.SpotLight(0x99daee, 11, 14, .6, .8, 1.5); rim.position.set(-4, 3.2, -4); rim.target = top; sc.add(rim);
  var rim2 = new T.SpotLight(0xff8a4a, 12, 14, .6, .8, 1.5); rim2.position.set(4.4, 2.6, -3.6); rim2.target = top; sc.add(rim2);
  /* حزمة الضوء */
  var gc = document.createElement('canvas'); gc.width = 4; gc.height = 256; var gx = gc.getContext('2d'), gr = gx.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 4, 256);
  var gt = new T.CanvasTexture(gc); [[1.55, .1, .075], [1.05, .06, .06]].forEach(function (q) { var m = new T.Mesh(new T.CylinderGeometry(q[1], q[0], 4.1, 40, 1, true), new T.MeshBasicMaterial({ map: gt, color: 0xffe3c0, transparent: true, opacity: q[2], blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false, fog: false })); m.position.set(0, 2.85, 0); sc.add(m); });
  /* غبار في الضوء */
  var P = 220, pa = new Float32Array(P * 3); for (i = 0; i < P; i++) { pa[i * 3] = (Math.random() - .5) * 5; pa[i * 3 + 1] = .5 + Math.random() * 3; pa[i * 3 + 2] = (Math.random() - .5) * 4; }
  var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pa, 3)); var dust = new T.Points(pg, new T.PointsMaterial({ color: 0xe3d2aa, size: .013, transparent: true, opacity: .55, depthWrite: false })); sc.add(dust);

  /* تبادل الكرات: ضربة ← ارتداد على النصف المقابل ← المضرب المقابل */
  var g = 9.8, dir = 1, seg = 0, st = 0, from, bnc, to, t1, t2, fast = 0, dn = 0;
  function v(X, Yy, Z) { return new T.Vector3(X, Yy, Z); }
  from = v(-1.6, 1.0, .1);
  function plan() { var h = fast > 0; bnc = v(dir * (.72 + Math.random() * .42), Y + r, (Math.random() - .5) * 1.05); to = v(dir * (1.55 + Math.random() * .2), .96 + Math.random() * .16, bnc.z + (bnc.z - from.z) * .5); t1 = h ? .33 : .47 + Math.random() * .08; t2 = h ? .2 : .27; if (h) fast--; }
  plan();
  function at(a, b, d, t, o) { var k = t / d; o.x = a.x + (b.x - a.x) * k; o.z = a.z + (b.z - a.z) * k; var vy = (b.y - a.y + .5 * g * d * d) / d; o.y = a.y + vy * t - .5 * g * t * t; }
  var swing = [9, 9];
  function step(dt) {
    var slow = .5 + .5 * Math.min(1, Math.abs(ball.position.x) / .9); st += dt * (fast ? 1 : .72 * slow + .1);
    if (seg === 0 && st >= t1) { st -= t1; seg = 1; var q = rings[ringI++ % 3]; q.position.x = bnc.x; q.position.z = bnc.z; q.userData.t = 0; }
    if (seg === 1 && st >= t2) { st -= t2; seg = 0; from.copy(to); swing[dir > 0 ? 1 : 0] = 0; dir = -dir; plan(); }
    if (seg === 0) at(from, bnc, t1, Math.min(st, t1), ball.position); else at(bnc, to, t2, Math.min(st, t2), ball.position);
    hist.unshift(ball.position.clone()); if (hist.length > N) hist.pop();
    hist.forEach(function (p, i) { var s = 1 - i / N; M.makeScale(s, s, s); M.setPosition(p); tr.setMatrixAt(i, M); }); tr.count = hist.length; tr.instanceMatrix.needsUpdate = true;
    rings.forEach(function (q) { var t = q.userData.t += dt; var k = Math.min(1, t / .6); q.scale.setScalar(.03 + k * .17); q.material.opacity = (1 - k) * .8; });
    pad.forEach(function (p, i) {
      var sgn = i ? 1 : -1, mine = (dir > 0) === !!i, tgt = mine ? to : v(sgn * 1.85, .98, 0), k = 1 - Math.exp(-dt * (mine ? 9 : 4)); swing[i] += dt;
      var w = swing[i] < .32 ? Math.sin(swing[i] / .32 * Math.PI) : 0;
      p.position.x += (tgt.x + sgn * .03 - p.position.x) * k; p.position.y += (tgt.y - p.position.y) * k; p.position.z += (tgt.z - p.position.z) * k;
      p.children[0].position.x = -sgn * w * .22; p.children[0].position.y = w * .07; p.rotation.z = sgn * (.15 - w * .7); p.rotation.x = Math.sin(p.position.z * 1.4) * .5 - .5;
    });
  }
  pad[0].position.set(-1.7, 1, 0); pad[1].position.set(1.7, 1, 0);
  var time = 0, W = 0, H = 0, scroll = 0;
  function size() { var b = cv.parentElement.getBoundingClientRect(); if (b.width === W && b.height === H) return; W = b.width; H = b.height; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
  function camera() {
    var port = W / H < .9, a = Math.sin(time * .11) * .38 + (port ? .85 : .5), d = port ? 7.1 : 4.9, rtl = document.documentElement.dir === 'rtl';
    cam.position.set(Math.sin(a) * d, 1.95 + Math.sin(time * .17) * .22 + scroll * 1.5, Math.cos(a) * d);
    var off = port ? 0 : (rtl ? .95 : -.95); cam.lookAt(0, port ? 1.0 : .86, 0);
    if (off) cam.setViewOffset(W, H, off * W * .2, 0, W, H); else cam.clearViewOffset();
  }
  function draw() { size(); camera(); R.render(sc, cam); }
  if (still) { for (i = 0; i < 40; i++) step(.016); draw(); addEventListener('resize', draw); return true; }
  var vis = true, last = 0; new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
  addEventListener('scroll', function () { scroll = Math.min(1, scrollY / (H || 1)); }, { passive: true });
  S.smash = function () { fast = 6; };
  S.frame = function (dt) { time += dt; step(dt); dust.rotation.y = time * .02; draw(); };
  (function loop(t) { requestAnimationFrame(loop); if (S.hold || !vis || document.hidden) { last = t; return; } var dt = Math.min(.04, (t - last) / 1000 || 0); last = t; S.frame(dt); })(0);
  return true;
};
})();
