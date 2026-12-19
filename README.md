# Rush

[Play Rush](https://jollymediagroup.github.io/Rush/) in a desktop browser with WebGPU, hardware acceleration and a keyboard and mouse. Allow the first load to finish, then click to play.

Walk forward through Portal 01. Press **1** to run first or **2** to defend first. **WASD** moves, **Shift** sprints and **C** crouches. Press **T** to toggle the TV filter, **M** for music or **Home** to return to the hall. **Esc** releases the mouse.

## Deployment

This repository contains the compiled browser game and the files that publish it. Unreal Engine and the editable project live outside this repository.

Each push to `main` starts the [Pages workflow](https://github.com/JollyMediaGroup/Rush/actions/workflows/pages.yml). A runner restores the WebAssembly module from its Brotli file, checks every file against the build checksums and publishes only `site/`. The final step checks the live build identifier, browser isolation setting and byte-range response. The workflow can also be run manually on `main` from Actions.
