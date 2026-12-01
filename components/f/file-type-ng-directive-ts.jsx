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
		"content": `<style>.ai9j8hk2u {
  stop-color: var(--svg-color--1dbf34, #1dbf34);
}

.ang0-8bkx {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h223v236H0z");
}

.c1zk0fbzi {
  stop-color: var(--svg-color--168f27, #168f27);
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.syowsfbjw {
  stop-color: var(--svg-color--1dbf34, #1dbf34);
  stop-opacity: 0;
}

.u8xd4mhwl {
  fill: var(--svg-color--007acc, #007acc);
  d: path("M27.41 19.65a3 3 0 0 1 1.41.81a4 4 0 0 1 .54.72s-1 .69-1.57 1.06a.5.5 0 0 1-.2-.22a1.3 1.3 0 0 0-1.06-.64a.92.92 0 0 0-1.12.91a1 1 0 0 0 .1.42a2.2 2.2 0 0 0 1.31.88c1.62.7 2.31 1.16 2.74 1.81a3.3 3.3 0 0 1 .26 2.76A3 3 0 0 1 27.31 30a7 7 0 0 1-1.72 0a4 4 0 0 1-2.3-1.2a4 4 0 0 1-.59-.87l.21-.13l.84-.48l.65-.38l.14.2a3 3 0 0 0 .86.82a2.1 2.1 0 0 0 2.2-.11a1 1 0 0 0 .13-1.25a4 4 0 0 0-1.55-.9A5.6 5.6 0 0 1 24 24.32a3 3 0 0 1-.62-1.13a5 5 0 0 1 0-1.44a2.8 2.8 0 0 1 2.32-2.15a6 6 0 0 1 1.71.05m-5.31.94v.93h-2.94v8.36h-2.08v-8.36h-2.94v-.91a9 9 0 0 1 0-.93h8v.92Z");
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVGw2qVedLe"><stop offset="0" class="ai9j8hk2u"/><stop offset="1" class="c1zk0fbzi"/></linearGradient><linearGradient id="SVGFW47jbyY"><stop offset="0" class="ai9j8hk2u"/><stop offset="1" class="syowsfbjw"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVGw2qVedLe)" class="qvdjvbboh"/><path fill="url(#SVGFW47jbyY)" class="qvdjvbboh"/></g><path class="u8xd4mhwl"/></g>`,
		"fallback": "vscode-icons:file-type-ng-directive-ts",
	});
}

export default Component;
