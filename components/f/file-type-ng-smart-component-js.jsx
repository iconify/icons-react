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
		"content": `<style>.hedgylb8i {
  stop-color: var(--svg-color--93000e, #93000e);
}

.ntxl6_ogr {
  stop-color: var(--svg-color--4a0007, #4a0007);
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.socouobsx {
  fill: var(--svg-color--4a0007, #4a0007);
  fill-opacity: var(--svg-fill-opacity--0-3, 0.3);
  d: path("m29.24 6.66l-.96 15.01l-9.14-19.69zm-6.33 19.41L16 30.01l-6.9-3.94l1.4-3.4h11zM16 9.46l3.62 8.8h-7.24zM3.7 21.67L2.77 6.66l10.1-4.67z");
}

.uoxihm-zh {
  fill: var(--svg-color--f7df1e, #f7df1e);
  d: path("m15.27 27.93l1.67-1.01c.32.57.6 1.05 1.31 1.05c.67 0 1.1-.26 1.1-1.29v-6.96h2.05v7a2.78 2.78 0 0 1-3.06 3.08a3.2 3.2 0 0 1-3.07-1.87m7.24-.22l1.67-.97a2.2 2.2 0 0 0 2.02 1.24c.85 0 1.39-.42 1.39-1c0-.7-.56-.96-1.5-1.37l-.5-.22c-1.48-.62-2.46-1.41-2.46-3.08a2.74 2.74 0 0 1 2.75-2.72l.25.01a3 3 0 0 1 2.9 1.64l-1.59 1.03a1.4 1.4 0 0 0-1.31-.88a.9.9 0 0 0-.98.8v.08c0 .61.38.86 1.26 1.24l.51.22c1.74.75 2.72 1.5 2.72 3.22c0 1.84-1.45 2.85-3.4 2.85a3.9 3.9 0 0 1-3.72-2.1");
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVGfCpNCryg"><stop offset="0" class="hedgylb8i"/><stop offset="1" class="ntxl6_ogr"/></linearGradient></defs><path fill="url(#SVGfCpNCryg)" transform="translate(2.76 1.99)scale(.11923)" class="qvdjvbboh"/><path class="socouobsx"/><path class="uoxihm-zh"/></g>`,
		"fallback": "vscode-icons:file-type-ng-smart-component-js",
	});
}

export default Component;
