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
		"content": `<style>.eihwe_bfd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M3 15l1 6l1-3l1 3l1-6m3 6v-4c0-1.1.9-2 2-2s2 .9 2 2v4m-4-2h4m3-4l2 6l2-6");
}
</style><path class="eihwe_bfd"/>`,
		"fallback": "coolicons:file-wav-round",
	});
}

export default Component;
