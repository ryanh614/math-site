document.addEventListener("DOMContentLoaded", function () {
  // Hero plot: a decaying cosine, p(t) = e^(-t/tau) cos(omega t)
  var wave = document.getElementById("wave");
  if (wave) {
    var W = 480, H = 300, x0 = 24, mid = H / 2, amp = 118;
    var tau = 0.32, omega = 34, steps = 600;
    var d = "", top = "", bot = "";
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var x = x0 + t * (W - x0 - 8);
      var env = Math.exp(-t / tau);
      var y = mid - amp * env * Math.cos(omega * t);
      d += (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
      top += (i ? "L" : "M") + x.toFixed(2) + " " + (mid - amp * env).toFixed(2);
      bot += (i ? "L" : "M") + x.toFixed(2) + " " + (mid + amp * env).toFixed(2);
    }
    wave.setAttribute("d", d);
    document.getElementById("envelope-top").setAttribute("d", top);
    document.getElementById("envelope-bottom").setAttribute("d", bot);

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && wave.getTotalLength) {
      var len = wave.getTotalLength();
      wave.style.strokeDasharray = len;
      wave.style.strokeDashoffset = len;
      wave.getBoundingClientRect();
      wave.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.3,.1,.2,1)";
      wave.style.strokeDashoffset = "0";
    }
  }

  // Copy citation buttons
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.dataset.target);
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.innerText.trim()).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy citation"; }, 1800);
      });
    });
  });
});
