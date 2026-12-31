import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bnr-6bbtv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17 10l-5.871-5.871A3 3 0 0 1 15 7h2ZM7 13V7h1l8.392 8.392A5 5 0 0 1 7 13");
}

.ft5dv1b6b {
  fill: none;
}

.i45wbrb7k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 11V7h-3M7 6v7a5 5 0 0 0 9.392 2.392M11.129 4.129A3 3 0 0 1 15 7m-3 4v7m-5-7L4 8m3 5H3m5 3l-3 3m12-8l3-3M3 2l19 19");
}
</style><g class="ft5dv1b6b"><path class="bnr-6bbtv"/><path class="i45wbrb7k"/></g>`,
		"fallback": "coolicons:bug-off-duotone-sharp",
	});
}

export default Component;
