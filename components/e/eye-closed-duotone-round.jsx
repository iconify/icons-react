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
		"content": `<style>.cu1i-h6mp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 8A9.75 9.75 0 0 1 3 8m3 4l-2 3m6-1l-1 3m5-3l1 3m3-5l2 3");
}
</style><path class="cu1i-h6mp"/>`,
		"fallback": "coolicons:eye-closed-duotone-round",
	});
}

export default Component;
