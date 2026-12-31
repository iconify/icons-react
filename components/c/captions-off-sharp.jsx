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
		"content": `<style>.c6mcgnbcr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 19H3V5h2m6 0h10v10M7 10h3m-3 4h2M2 2l20 20");
}
</style><path class="c6mcgnbcr"/>`,
		"fallback": "coolicons:captions-off-sharp",
	});
}

export default Component;
