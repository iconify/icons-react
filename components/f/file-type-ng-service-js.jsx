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
		"content": `<style>.ang0-8bkx {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h223v236H0z");
}

.evjdkcb4a {
  stop-color: var(--svg-color--5794e8, #5794e8);
}

.gxsxc1b7z {
  stop-color: var(--svg-color--5794e8, #5794e8);
  stop-opacity: 0;
}

.oe6c2jryq {
  stop-color: var(--svg-color--173d71, #173d71);
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.r3exxcc8z {
  fill: var(--svg-color--f7df1e, #f7df1e);
  d: path("m15.64 27.93l1.67-1A1.5 1.5 0 0 0 18.62 28c.67 0 1.1-.26 1.1-1.29v-7h2v7a2.78 2.78 0 0 1-3.06 3.09a3.2 3.2 0 0 1-3.07-1.87m7.29-.22l1.67-1a2.2 2.2 0 0 0 2 1.24a1.2 1.2 0 0 0 1.43-.86L28 27c0-.7-.56-1-1.49-1.36l-.51-.22c-1.48-.63-2.46-1.42-2.46-3.09a2.74 2.74 0 0 1 2.76-2.72l.24.01a3 3 0 0 1 2.91 1.64l-1.59 1a1.4 1.4 0 0 0-1.32-.88a.9.9 0 0 0-1 .88c0 .61.38.86 1.26 1.24l.51.22C29 24.47 30 25.23 30 26.95s-1.45 2.85-3.39 2.85a3.9 3.9 0 0 1-3.73-2.09");
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVG8bn92ckU"><stop offset="0" class="evjdkcb4a"/><stop offset="1" class="oe6c2jryq"/></linearGradient><linearGradient id="SVGqHD9BbYk"><stop offset="0" class="evjdkcb4a"/><stop offset="1" class="gxsxc1b7z"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVG8bn92ckU)" class="qvdjvbboh"/><path fill="url(#SVGqHD9BbYk)" class="qvdjvbboh"/></g><path class="r3exxcc8z"/></g>`,
		"fallback": "vscode-icons:file-type-ng-service-js",
	});
}

export default Component;
