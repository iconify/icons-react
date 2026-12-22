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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.u64upjbhz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 7h1V4a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 12 18v-3h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7");
}

.y0pvibc2r {
  d: path("M11 7h1V4a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 12 18v-3h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7M4.655 17.058C6.208 15.199 8.455 13.001 11 13h1a2 2 0 0 1 2 2v1.586l5.293-5.293a.414.414 0 0 0 0-.586L14 5.414V7a2 2 0 0 1-2 2h-1c-.941 0-1.878.224-2.671.743c-1.911 1.253-2.855 3.994-3.391 6.098q-.154.606-.283 1.217");
}
</style><g class="cuyn6tgcc"><path class="u64upjbhz"/><path class="y0pvibc2r"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-bulk",
	});
}

export default Component;
