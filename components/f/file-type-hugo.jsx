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
		"content": `<style>.c3b62abqa {
  fill: var(--svg-color--ff4088, #ff4088);
  stroke: var(--svg-color--c9177e, #c9177e);
  stroke-width: var(--svg-stroke-width--1-97px, 1.97px);
  d: path("m17.4 3.54l8.2 4.77a3.2 3.2 0 0 1 1.57 2.73v9.77c0 1.25-.67 2.4-1.75 3l-8.14 4.58c-1.09.61-2.4.6-3.48 0l-7.5-4.33a3.8 3.8 0 0 1-1.9-3.29V11.5a4 4 0 0 1 1.88-3.35l7.37-4.56c1.34-.5 2.73-.61 3.74-.05z");
}

.c7-vazbdn {
  fill: var(--svg-color--fff, #fff);
  d: path("M10.12 23.27V8.47h3.1v5.4h5.12V8.48h3.11v14.8h-3.1v-6.47h-5.13v6.46z");
}
</style><path class="c3b62abqa"/><path class="c7-vazbdn"/>`,
		"fallback": "vscode-icons:file-type-hugo",
	});
}

export default Component;
