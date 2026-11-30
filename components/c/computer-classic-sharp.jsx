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
		"content": `<style>.asdhdebft {
  d: path("M4 2H20V18H4ZM8 6H16V10H8ZM11 14H17M6 22H18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w1svyhk7r {
  fill: currentColor;
  d: path("M9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="asdhdebft"/><path class="w1svyhk7r"/></g>`,
		"fallback": "keyline-icons:computer-classic-sharp",
	});
}

export default Component;
