export function drawHud(canvas, s, route) {
  const c = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);
  // A dark upper vignette preserves legibility over pale dawn skies.
  const shade = c.createLinearGradient(0, 0, 0, 130);
  shade.addColorStop(0, '#102e3877');
  shade.addColorStop(1, '#102e3800');
  c.fillStyle = shade;
  c.fillRect(0, 0, w, 130);
  c.fillStyle = '#f9e6bb';
  c.shadowColor = '#efa94d';
  c.shadowBlur = 6;
  c.font = '14px monospace';
  c.fillText('SKY COURIER  /  VALLEY AIR SERVICE', 38, 42);
  c.fillText('SORTIE 01     •     RING RUNNER', 38, 68);
  c.textAlign = 'right';
  c.fillText(`SCORE  ${String(s.score).padStart(6, '0')}`, w - 38, 42);
  c.fillText(`GATES  ${s.ring} / ${route.length}`, w - 38, 68);
  c.textAlign = 'left';
  const target = route[s.ring];
  if (target && s.state === 'play') {
    const distance = Math.round(Math.hypot(target.x - s.x, target.z - s.z));
    c.textAlign = 'center';
    c.font = '18px monospace';
    c.fillText(`NEXT GATE  ${String(s.ring + 1).padStart(2, '0')}   ↓   ${distance} M`, w / 2, 100);
    c.textAlign = 'left';
  }
  c.fillStyle = '#112e36dd';
  c.fillRect(28, h - 114, w - 56, 86);
  const values = [
    ['ALTITUDE', `${Math.round(s.y * 3.28)} FT`],
    ['AIRSPEED', `${Math.round(s.speed * 1.94)} KT`],
    ['HEADING', `${(Math.round(s.heading * 180 / Math.PI) + 360) % 360}°`],
    ['THROTTLE', `${Math.round(s.throttle * 100)}%`],
    ['FUEL', `${Math.round(s.fuel)}%`],
  ];
  values.forEach(([label, value], i) => {
    const x = 55 + i * (w - 110) / 5;
    c.fillStyle = '#a8c4bc';
    c.font = '11px monospace';
    c.fillText(label, x, h - 85);
    c.fillStyle = '#ffe2a3';
    c.font = '26px monospace';
    c.fillText(value, x, h - 49);
  });
  c.save();
  c.translate(w / 2, h / 2);
  c.rotate(-s.roll);
  c.strokeStyle = '#fff0b999';
  c.beginPath();
  c.moveTo(-35, 0);
  c.lineTo(-10, 0);
  c.moveTo(10, 0);
  c.lineTo(35, 0);
  c.stroke();
  c.restore();
  c.font = '13px monospace';
  c.fillStyle = '#ffe2a3';
  c.fillText(`AIRFRAME  ${'●'.repeat(3 - Math.min(3, s.damage))}${'○'.repeat(Math.min(3, s.damage))}`, 38, h - 132);
  c.textAlign = 'right';
  c.fillText('P PAUSE   R RESTART   M SOUND', w - 38, h - 132);
  c.textAlign = 'left';
  if (s.stall || s.fuel < 15) {
    c.textAlign = 'center';
    c.fillStyle = '#ffb477';
    c.font = 'bold 22px monospace';
    c.fillText(s.stall ? 'STALL — LOWER NOSE' : 'LOW FUEL — RETURN TO RUNWAY', w / 2, 135);
    c.textAlign = 'left';
  }
  if (s.state !== 'play') {
    c.fillStyle = '#102e38cc';
    c.fillRect(55, 140, 610, 280);
    c.fillStyle = '#f6d18a';
    c.font = '14px monospace';
    c.fillText('SPECIAL DELIVERY  /  DAWN PATROL', 85, 181);
    c.font = 'bold 64px sans-serif';
    c.fillText(s.state === 'title' ? 'SKY COURIER' : s.state.toUpperCase(), 80, 255);
    c.font = '24px sans-serif';
    c.fillText('Ring Runner', 85, 297);
    c.font = '14px monospace';
    c.fillText('ENTER TO FLY   •   SIX GATES. ONE PERFECT LANDING.', 85, 350);
    c.fillText('W/S throttle   A/D bank   Q/E pitch   SPACE flare', 85, 382);
  }
}
