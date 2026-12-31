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
		"content": `<style>.d062g9bvv {
  stroke-opacity: 0.4;
  d: path("M5 18H3v-6h11V8h5l2 4v6h-2M9 18h6m-1-6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u4uf7rbgk {
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0M3 8h8m-7 4h6M4 8v4m3-4v4m3-4v4m6-4V6h1v2m-1 0h1m-5-4h1m7 0h1");
}
</style><g class="nrj6p8qat"><path class="d062g9bvv"/><path class="u4uf7rbgk"/></g>`,
		"fallback": "coolicons:fire-truck-duocolor-sharp",
	});
}

export default Component;
