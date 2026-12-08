document.querySelectorAll(".story-poster[data-player]").forEach((poster) => {
  poster.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();

    const player = document.createElement("iframe");
    const params = new URLSearchParams({ autoplay: "1", playsinline: "1", hl: document.documentElement.lang });
    if (poster.dataset.start !== "0") params.set("start", poster.dataset.start);
    player.src = `https://www.youtube-nocookie.com/embed/${poster.dataset.player}?${params}`;
    player.title = poster.dataset.title;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    poster.replaceWith(player);
    player.focus();
  });
});
