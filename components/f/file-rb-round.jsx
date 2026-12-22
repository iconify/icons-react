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
		"content": `<style>.vjs-a9btf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M5 21v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2H5m2 0l2 2m4-6h4c2.3 0 3 2 0 3c3 1 2.3 3 0 3h-4Z");
}
</style><path class="vjs-a9btf"/>`,
		"fallback": "coolicons:file-rb-round",
	});
}

export default Component;
