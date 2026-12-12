// Tiny GLBasic syntax highlighter for <pre><code class="glb"> blocks.
// Add keywords to the list below as you need them.
(function () {
  var keywords = [
    "IF","THEN","ELSE","ELSEIF","ENDIF","FOR","TO","STEP","NEXT","WHILE","WEND",
    "REPEAT","UNTIL","SELECT","CASE","DEFAULT","ENDSELECT","FUNCTION","ENDFUNCTION",
    "SUB","ENDSUB","GOSUB","RETURN","LOCAL","GLOBAL","STATIC","CONSTANT","TYPE","ENDTYPE",
    "DIM","REDIM","DIMPUSH","DIMDEL","FOREACH","IN","AND","OR","NOT","MOD","TRUE","FALSE",
    "INC","DEC","BREAK","CONTINUE","END","SELF","INLINE","ENDINLINE","IMPORT","GOTO",
    "SETSCREEN","SHOWSCREEN","DRAWRECT","DRAWLINE","DRAWSPRITE","LOADSPRITE","LOADBMP",
    "PRINT","RGB","SIN","COS","ABS","SQR","RND","KEY","MOUSESTATE","LIMITFPS","GETTIMERALL",
    "SETPIXEL","CLEARSCREEN","SMOOTHSHADING","ALPHAMODE","STARTPOLY","POLYVECTOR","ENDPOLY",
    "PLAYMUSIC","PLAYSOUND","LOADSOUND","X_MAKE3D","X_MAKE2D","X_DRAWOBJ","X_CAMERA"
  ];
  var kwRe = new RegExp("\\b(" + keywords.join("|") + ")\\b", "gi");

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightLine(line) {
    // Split off a // comment (ignore // inside strings)
    var out = "", inStr = false, i;
    for (i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') inStr = !inStr;
      if (!inStr && c === "/" && line[i + 1] === "/") break;
    }
    var code = line.slice(0, i), comment = line.slice(i);

    // Strings vs code parts
    var parts = code.split(/("[^"]*")/);
    parts.forEach(function (p) {
      if (p.charAt(0) === '"') {
        out += '<span class="str">' + esc(p) + "</span>";
      } else {
        p = esc(p)
          .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="num">$1</span>')
          .replace(kwRe, function (m) { return '<span class="kw">' + m + "</span>"; });
        out += p;
      }
    });
    if (comment) out += '<span class="com">' + esc(comment) + "</span>";
    return out;
  }

  document.querySelectorAll("code.glb").forEach(function (block) {
    block.innerHTML = block.textContent.split("\n").map(highlightLine).join("\n");
  });
})();
