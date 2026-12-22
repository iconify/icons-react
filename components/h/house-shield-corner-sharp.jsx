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
		"content": `<style>.c2yqebioa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.567 21H4V10l8-7l7.57 6.623M18 15h3v2c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-2z");
}
</style><path class="c2yqebioa"/>`,
		"fallback": "coolicons:house-shield-corner-sharp",
	});
}

export default Component;
