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
		"content": `<style>.wi51f5bbz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 19H3V5h3m6 0h9v9M3 9h7m6 0h5M7 15h4M3 2l19 19");
}
</style><path class="wi51f5bbz"/>`,
		"fallback": "coolicons:credit-card-off-sharp",
	});
}

export default Component;
