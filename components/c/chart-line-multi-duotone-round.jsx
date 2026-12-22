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
		"content": `<style>.ttbzs0mag {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m7 10l2.232-2.232A2.88 2.88 0 0 1 13 7.5a2.88 2.88 0 0 0 3.768-.268L21 3M3 4v12a4 4 0 0 0 4 4h14M7 16l2.211-1.658A3.62 3.62 0 0 1 13 14a3.42 3.42 0 0 0 3.718-.431L21 10");
}
</style><path class="ttbzs0mag"/>`,
		"fallback": "coolicons:chart-line-multi-duotone-round",
	});
}

export default Component;
