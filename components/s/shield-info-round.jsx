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
		"content": `<style>.c2905_b1t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q3.5 0 7-3m0 5h.01M12 11v4");
}
</style><path class="c2905_b1t"/>`,
		"fallback": "coolicons:shield-info-round",
	});
}

export default Component;
