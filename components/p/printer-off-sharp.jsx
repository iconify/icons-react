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
		"content": `<style>.wd1-394vy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 17H3V7h4m6 0h8v8M9 3h9v4m0 11v3H6v-6h9M2 2l20 20");
}
</style><path class="wd1-394vy"/>`,
		"fallback": "coolicons:printer-off-sharp",
	});
}

export default Component;
