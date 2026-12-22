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
		"content": `<style>.c8hpbxb3t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 16c6-3 10 3 16 0V4C14 7 10 1 4 4Zm0 0v5m5-11l2 2l4-4");
}
</style><path class="c8hpbxb3t"/>`,
		"fallback": "coolicons:flag-check-round",
	});
}

export default Component;
