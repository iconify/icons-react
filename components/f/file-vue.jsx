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
		"content": `<style>.w54q64sax {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V5a2 2 0 0 1 2-2h6m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M3 15l2 6l2-6m3 0v4c0 1.1.9 2 2 2s2-.9 2-2v-4m7 0h-4v6h4m-4-3h3");
}
</style><path class="w54q64sax"/>`,
		"fallback": "coolicons:file-vue",
	});
}

export default Component;
