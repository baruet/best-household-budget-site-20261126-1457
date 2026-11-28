// HearthLedger charts: small canvas drawings, no library.
// A donut of spending by category and grouped bars of income vs spending.
// Both handle the empty case (total 0) by drawing a grey ring / empty bars
// with a "nothing yet" note instead of leaving a blank canvas.

export function drawDonut(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 6;
  const inner = outer * 0.62;
  ctx.clearRect(0, 0, width, height);

  const total = slices.reduce((s, item) => s + item.value, 0);
  if (total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.arc(cx, cy, inner, 0, Math.PI * 2, true);
    ctx.fillStyle = '#e7e5e4';
    ctx.fill();
    ctx.fillStyle = '#78716c';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy + 5);
    return;
  }

  let angle = -Math.PI / 2;
  for (const item of slices) {
    if (item.value <= 0) continue;
    const sweep = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.arc(cx, cy, inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.fill();
    angle += sweep;
  }

  // centre label: total spent
  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`$${Math.round(total).toLocaleString('en-US')}`, cx, cy - 2);
  ctx.fillStyle = '#78716c';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent in Nov', cx, cy + 16);
}

export function drawBars(canvas, months) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  const padLeft = 52;
  const padRight = 12;
  const padTop = 14;
  const padBottom = 26;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const maxValue = Math.max(1000, ...months.flatMap((m) => [m.income, m.spent]));
  const scale = plotHeight / (maxValue * 1.05);

  // gridlines + y labels
  ctx.strokeStyle = '#e7e5e4';
  ctx.fillStyle = '#78716c';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const value = (maxValue / steps) * i;
    const y = padTop + plotHeight - value * scale;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillText(`$${Math.round(value / 1000)}k`, padLeft - 6, y + 4);
  }

  const groupWidth = plotWidth / months.length;
  const barWidth = Math.min(26, (groupWidth - 18) / 2);
  months.forEach((month, index) => {
    const groupX = padLeft + index * groupWidth;
    const centre = groupX + groupWidth / 2;
    const incomeHeight = month.income * scale;
    const spentHeight = month.spent * scale;
    ctx.fillStyle = '#166534';
    ctx.fillRect(centre - barWidth - 2, padTop + plotHeight - incomeHeight, barWidth, incomeHeight);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(centre + 2, padTop + plotHeight - spentHeight, barWidth, spentHeight);
    ctx.fillStyle = '#44403c';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(month.month, centre, height - 8);
  });
}
