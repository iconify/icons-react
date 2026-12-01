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

.hedgylb8i {
  stop-color: var(--svg-color--93000e, #93000e);
}

.ntxl6_ogr {
  stop-color: var(--svg-color--4a0007, #4a0007);
}

.nydyd_4zv {
  stop-color: var(--svg-color--93000e, #93000e);
  stop-opacity: 0;
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.tislhsbsk {
  fill: var(--svg-color--007acc, #007acc);
  d: path("M27.04 19.65a3 3 0 0 1 1.41.81a4 4 0 0 1 .55.73c0 .03-.98.69-1.58 1.06q-.04 0-.2-.23a1.3 1.3 0 0 0-1.06-.63c-.68-.05-1.13.3-1.12.9a1 1 0 0 0 .1.43c.15.31.43.5 1.3.88c1.63.7 2.32 1.15 2.75 1.8a3.3 3.3 0 0 1 .26 2.76a3 3 0 0 1-2.5 1.8a7 7 0 0 1-1.72-.02a4 4 0 0 1-2.3-1.2a4 4 0 0 1-.59-.87l.2-.14l.85-.48l.65-.38l.13.2a3 3 0 0 0 .86.82a2.1 2.1 0 0 0 2.2-.1a1 1 0 0 0 .13-1.26c-.18-.25-.54-.46-1.56-.9a6 6 0 0 1-2.12-1.31a3 3 0 0 1-.62-1.13a5 5 0 0 1-.04-1.44a2.8 2.8 0 0 1 2.3-2.15a6 6 0 0 1 1.72.05m-5.3.94v.93H18.8v8.36h-2.09v-8.36h-2.94v-.91a9 9 0 0 1 .03-.93c0-.02 1.8-.03 3.97-.02h3.95Z");
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVGfCpNCryg"><stop offset="0" class="hedgylb8i"/><stop offset="1" class="ntxl6_ogr"/></linearGradient><linearGradient id="SVGEdYj2cjf"><stop offset="0" class="hedgylb8i"/><stop offset="1" class="nydyd_4zv"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVGfCpNCryg)" class="qvdjvbboh"/><path fill="url(#SVGEdYj2cjf)" class="qvdjvbboh"/></g><path class="tislhsbsk"/></g>`,
		"fallback": "vscode-icons:file-type-ng-smart-component-ts",
	});
}

export default Component;
