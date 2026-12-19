(function () {
  var layouts = {
    EN: ["qwertyuiop", "asdfghjkl", "zxcvbnm"],
    RU: ["йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю"]
  };
  var lang = "EN";
  var shift = false;
  var board = document.getElementById("vboard");
  var toggle = document.getElementById("vkey");
  var find = document.getElementById("find");
  if (!board || !toggle || !find) return;

  function field() {
    var el = document.activeElement;
    if (el && el.matches && el.matches("input, textarea") && !el.hidden && el.id !== "file") return el;
    return find;
  }

  function write(input, value, pos) {
    var max = input.maxLength > 0 ? input.maxLength : 1000;
    if (value.length > max) value = value.slice(0, max);
    var proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(input, value);
    if (input.setSelectionRange) input.setSelectionRange(pos, pos);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function typeChar(ch) {
    var input = field();
    if (input.id === "pagenum" && !/\d/.test(ch)) return;
    var start = input.selectionStart == null ? input.value.length : input.selectionStart;
    var end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
    write(input, input.value.slice(0, start) + ch + input.value.slice(end), start + ch.length);
  }

  function backspace() {
    var input = field();
    var start = input.selectionStart == null ? input.value.length : input.selectionStart;
    var end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
    if (start === end && start > 0) start -= 1;
    write(input, input.value.slice(0, start) + input.value.slice(end), start);
  }

  function key(label, className, action) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (className) button.className = className;
    var stamp = 0;
    function run(event) {
      if (event.type === "pointerdown") event.preventDefault();
      var now = Date.now();
      if (now - stamp < 50) return;
      stamp = now;
      action();
    }
    button.addEventListener("pointerdown", run);
    button.addEventListener("click", run);
    return button;
  }

  function paint() {
    board.replaceChildren();
    var digits = document.createElement("div");
    digits.className = "vrow";
    "1234567890@.".split("").forEach(function (ch) {
      digits.append(key(ch, "", function () { typeChar(ch); }));
    });
    board.append(digits);
    layouts[lang].forEach(function (row) {
      var line = document.createElement("div");
      line.className = "vrow";
      row.split("").forEach(function (ch) {
        var shown = shift ? ch.toUpperCase() : ch;
        line.append(key(shown, "", function () {
          typeChar(shift ? ch.toUpperCase() : ch);
          if (shift) { shift = false; paint(); }
        }));
      });
      board.append(line);
    });
    var controls = document.createElement("div");
    controls.className = "vrow";
    controls.append(key(shift ? "AA" : "Aa", "mark" + (shift ? " on" : ""), function () {
      shift = !shift;
      paint();
    }));
    controls.append(key(lang, "mark", function () {
      lang = lang === "EN" ? "RU" : "EN";
      shift = false;
      paint();
    }));
    controls.append(key("space", "grow mark", function () { typeChar(" "); }));
    controls.append(key("del", "mark", backspace));
    controls.append(key("clear", "mark", function () { write(field(), "", 0); }));
    board.append(controls);
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(open));
    board.hidden = !open;
    if (open) {
      if (window.matchMedia("(max-width: 820px)").matches) document.body.classList.add("review");
      find.focus();
    }
  });

  paint();
})();
