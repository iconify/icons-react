import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.g07rtmkjb {
  fill: none;
  stroke: var(--svg-color--c5c5c5, #c5c5c5);
  stroke-width: var(--svg-stroke-width--0-96px, 0.96px);
  opacity: var(--svg-opacity--0-3, 0.3);
}

.i2fjyjcvr {
  fill: var(--svg-color--1a348f, #1a348f);
}

.mqg3occ3a {
  d: path("M10.7 2.5h.07a.9.9 0 0 1 .85.86v3.2H9.89v-3.2a.87.87 0 0 1 .82-.86zm5.24 0h.1a.9.9 0 0 1 .83.86v3.2h-1.74v-3.2a.9.9 0 0 1 .8-.86zm5.26 0h.08a.87.87 0 0 1 .83.85v3.22h-1.73v-3.2a.9.9 0 0 1 .82-.87M2.5 10.72a.9.9 0 0 1 .85-.83h3.22v1.73H3.5a1 1 0 0 1-.63-.16a.9.9 0 0 1-.37-.7Zm22.94-.84h3.1a1 1 0 0 1 .55.14a.9.9 0 0 1 .4.7a1 1 0 0 1-.28.67a1 1 0 0 1-.65.23h-3.12zM2.5 15.95a.9.9 0 0 1 .86-.82h3.2v1.74h-3.2a.9.9 0 0 1-.86-.81Zm22.94-.82h3.2a.9.9 0 0 1 .86.8v.1a1 1 0 0 1-.32.64a1 1 0 0 1-.6.2h-3.15zM2.91 20.51a1 1 0 0 1 .6-.13h3.04q.02.87 0 1.74h-3.2a.9.9 0 0 1-.86-.83v-.08a.9.9 0 0 1 .42-.7m22.52-.13h3.2a.9.9 0 0 1 .86.8v.1a.9.9 0 0 1-.86.83h-3.2zM9.88 25.43h1.74v3.13a1 1 0 0 1-.23.65a1 1 0 0 1-.63.29h-.05a.87.87 0 0 1-.83-.85zm5.25 0h1.74v3.21a.9.9 0 0 1-.8.86h-.12a1 1 0 0 1-.6-.3a1 1 0 0 1-.22-.65zm5.25 3.2v-3.2h1.74v3a1 1 0 0 1-.1.6a.9.9 0 0 1-.73.47h-.08a.9.9 0 0 1-.83-.86zm4.04-20.01a2.3 2.3 0 0 0-1.37-1.17a3 3 0 0 0-1-.13l-12.46.01a2.4 2.4 0 0 0-2.12 1.54a4 4 0 0 0-.15 1.3V22.2a3 3 0 0 0 .26 1.18a2.3 2.3 0 0 0 1.37 1.17a4 4 0 0 0 1.2.13h11.7a4 4 0 0 0 1.2-.13a2.3 2.3 0 0 0 1.5-1.51a4 4 0 0 0 .13-1.2V9.8a3 3 0 0 0-.26-1.18");
}

.t8nm0cczd {
  fill: var(--svg-color--c5c2ff, #c5c2ff);
  d: path("m7.8 8.58l.1-.2l1.85.03h.8q.7-.04 2.66-.04h.8l.68.02a.2.2 0 0 1 .1.1l-.02.19q-.07.11-.34.11h-.1a10 10 0 0 0-1.06.06a2 2 0 0 0-.96.23a.4.4 0 0 0-.15.33a4 4 0 0 0 .38 1.35l1.75 4.07l.61 1.35q.9 2.14 1.76 4.38l.17.43l.77-1.88q.6-1.43 1.2-3.04l.8-2.17l.13-.46a16 16 0 0 0 1.11-3.86a.5.5 0 0 0-.15-.35a1 1 0 0 0-.5-.29a8 8 0 0 0-.9-.14l-.86-.1a.3.3 0 0 1-.1-.2l.03-.1l3.74-.02h1.23a3 3 0 0 1 .85.1v.1l-.06.22a2 2 0 0 1-.5.1a4 4 0 0 0-1.2.28a2 2 0 0 0-.49.66l-3.02 7.5q-1.4 3.36-2 5.22l-.34 1l-.25.1l-.3-.04q-1.36-3.54-2.23-5.48l-3.52-8a3 3 0 0 0-.57-.86a5 5 0 0 0-1.33-.4l-.45-.12a.3.3 0 0 1-.1-.2");
}
</style><use href="#SVGLDQNhd5A" class="g07rtmkjb"/><g class="i2fjyjcvr"><path id="SVGLDQNhd5A" class="mqg3occ3a"/></g><path class="t8nm0cczd"/>`,
		"fallback": "vscode-icons:file-type-verilog",
	});
}

export default Component;
