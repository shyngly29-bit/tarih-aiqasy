// Связь телефонов учеников с доской через Supabase Realtime. Сообщения не сохраняются в базе.
// Ключ публичный: он рассчитан на браузер.
window.Net = (() => {
  const HOST = 'zywtrktdmyklrmctxnex.supabase.co', KEY = 'sb_publishable_gR2MwqAX7i2gEsMwPZBpHA_n9CZO8JT';
  function listen(topic, onMsg, onState = () => { }) {
    let ws, beat, retry, ref = 1, alive = true, closed = false, wait = 1000;
    const full = 'realtime:' + topic;
    const open = () => {
      clearTimeout(retry); clearInterval(beat);
      const w = ws = new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
      const say = (t, event, payload = {}) => w.readyState === 1 && w.send(JSON.stringify({ topic: t, event, payload, ref: String(++ref), join_ref: '1' }));
      w.onopen = () => {
        say(full, 'phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, private: false } });
        alive = true; beat = setInterval(() => { if (!alive) return w.close(); alive = false; say('phoenix', 'heartbeat'); }, 20000);
      };
      w.onmessage = e => {
        alive = true; const m = JSON.parse(e.data); if (m.topic !== full) return;
        if (m.event === 'phx_reply') { if (m.payload.status === 'ok') { wait = 1000; onState(true); } else w.close(); }
        else if (m.event === 'phx_error' || m.event === 'phx_close') w.close();
        else if (m.event === 'broadcast') onMsg(m.payload.event, m.payload.payload || {});
      };
      w.onclose = () => { if (w !== ws || closed) return; clearInterval(beat); onState(false); retry = setTimeout(open, wait); wait = Math.min(wait * 2, 10000); };
    };
    const wake = () => { if (!closed && !document.hidden && ws.readyState > 1) { wait = 1000; open(); } };
    addEventListener('online', wake); document.addEventListener('visibilitychange', wake);
    open();
    return () => { closed = true; clearTimeout(retry); clearInterval(beat); ws.close(); removeEventListener('online', wake); document.removeEventListener('visibilitychange', wake); };
  }
  async function send(topic, event, payload) {
    const r = await fetch(`https://${HOST}/realtime/v1/api/broadcast`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ topic, event, payload, private: false }] }) });
    if (!r.ok) throw new Error('send ' + r.status);
  }
  return { listen, send };
})();
