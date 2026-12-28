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
		"content": `<style>.fv138hb6k {
  fill: currentColor;
  d: path("M16.0257 8.6223C16.0257 9.1745 15.578 9.6223 15.0257 9.6223C14.4734 9.6223 14.0257 9.1745 14.0257 8.6223C14.0257 8.07 14.4734 7.6223 15.0257 7.6223C15.578 7.6223 16.0257 8.07 16.0257 8.6223Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jzeq2b7hq {
  d: path("M2 18.5012L14.401 3L22 9.0792C21.2658 13.1986 18.2044 17.0252 14.3467 18.6458L9.8712 15.0654L5.1235 21ZM6.7477 12.5666L9.8712 15.0654");
}
</style><g class="gp_8x1bzb"><path class="jzeq2b7hq"/><path class="fv138hb6k"/></g>`,
		"fallback": "keyline-icons:cleaver-sharp",
	});
}

export default Component;
