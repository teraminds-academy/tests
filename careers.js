/* 10+2 Career Options interest form. No network calls, no personal data: choices live in localStorage on this device only.
   The viewer copies a short summary and may paste it as a YouTube comment. Phone numbers and emails are stripped from the free text. */
(function () {
  "use strict";
  var KEY = "tm_careers_interest_v1";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  if (!$("#make")) return;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function scrub(t) {
    var before = t;
    t = t.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[removed]");            // emails
    t = t.replace(/(\+?\d[\d\s().-]{6,}\d)/g, "[removed]");                            // phone-like digit runs (7+ digits)
    return { text: t.trim(), changed: t !== before };
  }
  function state() {
    var c = $$('input[name="cls"]').filter(function (x) { return x.checked; })[0];
    return { cls: c ? c.value : "", streams: $$("#streams input").filter(function (x) { return x.checked; }).map(function (x) { return x.value; }), note: $("#note").value };
  }
  function restore() {
    var s = load();
    $$('input[name="cls"]').forEach(function (x) { x.checked = x.value === s.cls; });
    $$("#streams input").forEach(function (x) { x.checked = (s.streams || []).indexOf(x.value) >= 0; });
    $("#note").value = s.note || ""; $("#count").textContent = $("#note").value.length;
  }
  function summary() {
    var s = state(); var sc = scrub(s.note || ""); s.note = sc.text; save(s);
    var lines = ["#10keBaadKya · my interest", "Class: " + (s.cls || "not given"), "Routes: " + (s.streams.length ? s.streams.join(", ") : "not given")];
    if (s.note) lines.push("Suggestion: " + s.note);
    $("#summary").textContent = lines.join("\n"); $("#scrubbed").hidden = !sc.changed; $("#out").hidden = false; $("#summary").focus();
  }
  document.addEventListener("change", function () { var s = state(); s.note = scrub(s.note).text; save(s); });
  $("#note").addEventListener("input", function () { $("#count").textContent = this.value.length; });
  $("#make").addEventListener("click", summary);
  $("#copy").addEventListener("click", function () {
    var t = $("#summary").textContent;
    var done = function () { $("#copied").textContent = "Copied. Paste it as a comment under the video."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { selectText(); });
    else selectText();
  });
  function selectText() { var r = document.createRange(); r.selectNodeContents($("#summary")); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); $("#copied").textContent = "Selected: press copy on your phone."; }
  $("#clear").addEventListener("click", function () { try { localStorage.removeItem(KEY); } catch (e) {} restore(); $("#out").hidden = true; });
  restore();
})();
