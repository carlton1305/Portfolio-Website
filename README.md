# Portfolio-Website

Carlton Subrata's portfolio: a 3D desk with an old computer on it. The page opens on the desk, the camera moves into the computer's screen, and everything is there on one page to scroll. The buttons on the left jump between sections.

## Run it

```sh
npm install
npm run dev      # local site with live reload
npm run build    # production files in dist/
```

Vercel builds it with the settings in `vercel.json`.

## Change it

| To change | Edit |
| --- | --- |
| Any text, link, project or number | `src/content.js` |
| Charts in the project pages | `src/os/charts.js` |
| Terminal commands | `src/os/terminal.js` |
| Sections on the page, their order and their look | `src/os/os.js`, `src/os/os.css` |
| The computer | `src/scene/computer.js` |
| Objects on the desk | `src/scene/props.js` |
| Camera, lights and layout of the room | `src/scene/room.js` |
| Timing of the opening move | `src/main.js` |

Every section and project has its own link, for example `/#contact` or `/#uber`. Those links skip the opening move.

To refresh the PDF résumé, edit `resume/carlton-subrata-resume.tex`, compile it with LaTeX (Overleaf works), and save the result as `public/carlton-subrata-resume.pdf`. That copy leaves out the phone number because the site is public. Then make the same change in `src/content.js`, which feeds `/resume.html`.

## How the screen works

The page inside the computer is ordinary HTML placed in the 3D scene with three.js's `CSS3DRenderer`, behind the WebGL canvas. The monitor's screen is a transparent hole in that canvas, so the text stays sharp and links, selection and the keyboard work. On small windows the page fills the whole window, and without WebGL the site opens straight to it.
