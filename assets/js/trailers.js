// Mirrors the live site: starting one trailer pauses any other playing trailer.
(function () {
  var videos = document.querySelectorAll("video");
  videos.forEach(function (v) {
    v.addEventListener("play", function () {
      videos.forEach(function (o) { if (o !== v && !o.paused) o.pause(); });
    });
  });
})();
