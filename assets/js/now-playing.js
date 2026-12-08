// Swap the track baked in at build time for what ListenBrainz reports right now.
(() => {
  const pill = document.querySelector(".np[data-user]");
  if (!pill) return;
  const api = "https://api.listenbrainz.org/1/user/" + encodeURIComponent(pill.dataset.user);
  const first = (path) =>
    fetch(api + path)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => d.payload.listens[0]);
  const show = (listen, live) => {
    if (!listen) return;
    pill.querySelector(".trk").textContent = listen.track_metadata.track_name;
    pill.querySelector(".by").textContent = listen.track_metadata.artist_name;
    pill.querySelector(".sr").textContent = live ? "Now playing:" : "Last played:";
    pill.classList.toggle("live", live);
    pill.hidden = false;
  };
  first("/playing-now")
    .then((now) => (now ? show(now, true) : first("/listens?count=1").then((last) => show(last, false))))
    .catch(() => {});
})();
