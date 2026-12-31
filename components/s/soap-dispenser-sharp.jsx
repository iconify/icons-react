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
		"content": `<style>.au2x_sbou {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 9h10v12H7Zm3 0V7h4v2m-2-2V3M9 3h6v2");
}
</style><path class="au2x_sbou"/>`,
		"fallback": "coolicons:soap-dispenser-sharp",
	});
}

export default Component;
