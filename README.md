# Rush

[Play Rush](https://jollymediagroup.github.io/Rush/) on a desktop browser with WebGL 2 or WebGPU, a keyboard and a mouse. The game checks browser capabilities on launch. Compatible WebGPU browsers get the Unreal renderer. Other supported browsers use a WebGL 2 renderer with the same C++ match simulation. The lighting, effects and broadcast overlays differ between renderers.

Click to play and walk forward through Portal 01. Press **1** to run first or **2** to defend first. You play both roles in a match.

| Control | Action |
| --- | --- |
| WASD, Shift, Space | Move, sprint, jump |
| C, Z, Q / E | Crouch or slide, crawl at the fort, lean |
| F, right click, left click | Pick up a station weapon, focus, fire |
| V, T, M | Switch runner camera, toggle TV effects, toggle music |
| Space, R | Skip a replay, watch the recap from results |
| Home | Return to the hall |

If your browser blocks mouse capture, the [WebGL version](https://jollymediagroup.github.io/Rush/?webgl=1) also supports aiming with the arrow keys or dragging the mouse.

## Deployment

This repository contains compiled browser builds, runtime assets and deployment files. The editable Unreal project stays outside this repository. Each push to `main` starts the [Pages workflow](https://github.com/JollyMediaGroup/Rush/actions/workflows/pages.yml), checks build files, publishes `site/`, and verifies both entry points on the live site.
