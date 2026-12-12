# Anubbis6175 – GLBasic Code, Demos & Tools

My GitHub Pages site for GLBasic code and examples, notes on my unofficial compiler updates (no binaries shared), YouTube videos and browser (WASM) demos.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole site: What's new, Code, Videos, Tools (itch.io) and WASM demos sections |
| `style.css` | Dark retro look with a copper-bar stripe under the header |
| `glbasic.js` | Small highlighter for GLBasic code in `<pre><code class="glb">` blocks |
| `.nojekyll` | Empty file that stops GitHub ignoring folders whose names start with `_` (needed for some HTML5 builds) |

## Adding things

- **New post:** copy an `<article class="post">` block in the *What's new* section and put it at the top.
- **Code:** paste GLBasic code between `<pre><code class="glb">` and `</code></pre>`. Change any `<` to `&lt;`.
- **YouTube video:** swap `VIDEO_ID` in an iframe for the code after `watch?v=` in the video's address.
- **WASM demo:** make a folder like `demos/sinebars/`, upload the HTML5 build into it, and copy a card in the *WASM demos* section to link to it.
