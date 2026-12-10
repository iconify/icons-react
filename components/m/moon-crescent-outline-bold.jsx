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
		"content": `<style>.xyzut5z7s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
  d: path("M17.5 3a9 9 0 1 0 0 18 7 7 0 0 1 0 -18");
}
</style><path class="xyzut5z7s"/>`,
		"fallback": "iconmind:moon-crescent-outline-bold",
	});
}

export default Component;
