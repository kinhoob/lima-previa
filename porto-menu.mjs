export const portoSlug = 'lima';
export const executive = 'Menu executivo';
export const entries = ['Cebiche clásico', 'Wantán frito'];

export function choicesFor(item) {
  if (item.category === executive) return { label: 'Entrada', values: entries };
  return null;
}

const recifeTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Recife', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
});

// Lima: terça a domingo, 12h-15h30 e 18h30-22h30. Segunda fechado.
export function portoOpen(now = new Date()) {
  const parts = Object.fromEntries(recifeTime.formatToParts(now).map(({ type, value }) => [type, value]));
  if (parts.weekday === 'Mon') return false;
  const h = Number(parts.hour) + Number(parts.minute) / 60;
  return (h >= 12 && h < 15.5) || (h >= 18.5 && h < 22.5);
}

export function availability() { return ''; }
