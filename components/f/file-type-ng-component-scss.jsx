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

.e2e82nbve {
  stop-color: var(--svg-color--b13138, #b13138);
}

.ho413kbqm {
  stop-color: var(--svg-color--de3641, #de3641);
}

.o2csgdcqi {
  fill: var(--svg-color--fff, #fff);
  d: path("M27.26 18.44c-.33-1.31-2.5-1.73-4.55-1a10 10 0 0 0-3.49 2c-1.13 1.06-1.31 2-1.23 2.36c.26 1.36 2.12 2.24 2.88 2.9c-.22.11-1.87.95-2.26 1.8a1.2 1.2 0 0 0 .38 1.63a2.3 2.3 0 0 0 2.49-1a2.5 2.5 0 0 0 .25-2.25a3 3 0 0 1 1.13-.06c1.29.15 1.54 1 1.49 1.29a1 1 0 0 1-.41.58q-.13.07-.11.12q.02.08.13 0a1 1 0 0 0 .7-.9a1.8 1.8 0 0 0-1.97-1.66l-.1.01a4 4 0 0 0-1.15.16l-.06-.06c-.83-.88-2.36-1.51-2.3-2.7c0-.43.17-1.57 2.94-3c2.27-1.13 4.1-.82 4.4-.13c.45 1-1 2.82-3.33 3.08a1.8 1.8 0 0 1-1.49-.38c-.12-.14-.14-.14-.19-.12s0 .16 0 .23a1.4 1.4 0 0 0 .85.67a4.5 4.5 0 0 0 2.74-.2c1.47-.55 2.59-2.09 2.26-3.37m-6.08 6.66a2 2 0 0 1 0 1.1v.22a2 2 0 0 1-.34.5a1.3 1.3 0 0 1-1.28.49c-.28-.15-.14-.82.36-1.34a5 5 0 0 1 1.3-.93Z");
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.xsm0fac2q {
  fill: var(--svg-color--c69, #c69);
  d: path("M22.65 15.29a7.35 7.35 0 1 1-7.35 7.35a7.35 7.35 0 0 1 7.35-7.35");
}

.yagxylmfe {
  stop-color: var(--svg-color--de3641, #de3641);
  stop-opacity: 0;
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVGsG9qJbtn"><stop offset="0" class="ho413kbqm"/><stop offset="1" class="e2e82nbve"/></linearGradient><linearGradient id="SVGBu3X2bSJ"><stop offset="0" class="ho413kbqm"/><stop offset="1" class="yagxylmfe"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVGsG9qJbtn)" class="qvdjvbboh"/><path fill="url(#SVGBu3X2bSJ)" class="qvdjvbboh"/></g><path class="xsm0fac2q"/><path class="o2csgdcqi"/></g>`,
		"fallback": "vscode-icons:file-type-ng-component-scss",
	});
}

export default Component;
