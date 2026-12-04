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
		"content": `<style>.h0i0qgrmw {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.38 11.75a7 7 0 0 1 1.36 4.14a7 7 0 0 1-.1 1.1l.27.02a4.1 4.1 0 0 0 4.27-3.92a4.1 4.1 0 0 0-4.28-3.92a4.5 4.5 0 0 0-2.94 1.08a8 8 0 0 1 1.42 1.5");
}

.k6o6mrbax {
  d: path("m3.98 15.46l-.01-6.95a.6.6 0 0 1 .53-.56h.1l6.05-.01a16 16 0 0 1 6.07.95a9 9 0 0 1 2.24 1.36a4.5 4.5 0 0 1 2.95-1.08a4.1 4.1 0 0 1 4.27 3.92A4.1 4.1 0 0 1 21.91 17l-.27-.01a7 7 0 0 1-.23.95a85 85 0 0 1 8.59 2.6V2H2v13.4q1 0 1.98.06m22.8-7.94a1.3 1.3 0 0 1 1.37 1.26a1.38 1.38 0 0 1-2.74 0a1.3 1.3 0 0 1 1.37-1.26");
}

.ojnlfsbzc {
  fill: var(--svg-color--b03931, #b03931);
}

.pfsdhbbki {
  opacity: var(--svg-opacity--0-3, 0.3);
}

.ssfh7owdx {
  d: path("M10.48 20.84a16 16 0 0 0 2.9-.2a8 8 0 0 0 1.6-.5a6 6 0 0 0 1.2-.75a4.5 4.5 0 0 0 1.5-2.27a89 89 0 0 0-9.9-1.41v5.13Z");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.w-rts2bwf {
  cx: 26.78px;
  cy: 8.78px;
  fill: var(--svg-color--fff, #fff);
  rx: 1.37px;
  ry: 1.26px;
}

.xsnv-i6zr {
  fill: var(--svg-color--fff, #fff);
  d: path("m4.67 23.88l5.63-.02a32 32 0 0 0 3.32-.11h.02a12 12 0 0 0 1.97-.47a10 10 0 0 0 3.26-1.72A8 8 0 0 0 21 18.98a7 7 0 0 0 .42-1.04a7 7 0 0 0 .32-2.05a7 7 0 0 0-1.36-4.15a8 8 0 0 0-1.42-1.5a9 9 0 0 0-2.24-1.35a16 16 0 0 0-6.07-.95H4.5a.6.6 0 0 0-.53.57v6.95L4 23.2a.62.62 0 0 0 .68.69m3.1-12.9h2.6a22 22 0 0 1 2.61.09a7 7 0 0 1 1.63.44a6 6 0 0 1 1.5.82a4.1 4.1 0 0 1 1.76 3.46a5 5 0 0 1-.18 1.32a4.5 4.5 0 0 1-1.52 2.27a6 6 0 0 1-1.18.75a8 8 0 0 1-1.63.5a16 16 0 0 1-2.9.2H7.79l-.01-5.13Z");
}

.z35omsiun {
  d: path("M17.86 15.8a4.1 4.1 0 0 0-1.75-3.47a6 6 0 0 0-1.5-.82a7 7 0 0 0-1.64-.44a22 22 0 0 0-2.6-.1h-2.6v4.74a89 89 0 0 1 9.91 1.4a5 5 0 0 0 .18-1.32");
}

.zzt1pprcb {
  d: path("M20.99 18.98a8 8 0 0 1-2.12 2.58a10 10 0 0 1-3.26 1.71a12 12 0 0 1-1.97.47a32 32 0 0 1-3.34.1l-5.63.04a.62.62 0 0 1-.68-.69l-.01-7.73Q3 15.4 2 15.4V30h28v-9.46a85 85 0 0 0-8.59-2.6a7 7 0 0 1-.42 1.04");
}
</style><defs><linearGradient id="SVG6CpJteXm" x1="17" x2="15" y1="17" y2="30" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></linearGradient><linearGradient id="SVG7dM0bdSN" x1="13" x2="11" y1="17" y2="29" href="#SVG6CpJteXm"/></defs><g class="ojnlfsbzc"><path class="k6o6mrbax"/><path class="z35omsiun"/><path id="SVG6zPhgecu" class="zzt1pprcb"/></g><use fill="url(#SVG6CpJteXm)" href="#SVG6zPhgecu" class="pfsdhbbki"/><g class="ojnlfsbzc"><path id="SVGvJXFUbQO" class="ssfh7owdx"/></g><use fill="url(#SVG7dM0bdSN)" href="#SVGvJXFUbQO" class="pfsdhbbki"/><path class="h0i0qgrmw"/><ellipse class="w-rts2bwf"/><path class="xsnv-i6zr"/>`,
		"fallback": "vscode-icons:file-type-dlang",
	});
}

export default Component;
