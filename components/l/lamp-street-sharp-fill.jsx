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
		"content": `<style>.b5blgnjzc {
  d: path("M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M1 22L9 22M11.6 11L13 18L19 18L20.4 11M16 18L16 21.4");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zoox--b2x {
  fill: currentColor;
  d: path("M21.4684 10L16.7682 4.3598C16.5782 4.1318 16.2968 4 16 4C15.7032 4 15.4218 4.1318 15.2318 4.3598L10.5316 10L9 10L9 12L23 12L23 10Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zoox--b2x"/><path class="b5blgnjzc"/></g>`,
		"fallback": "keyline-icons:lamp-street-sharp-fill",
	});
}

export default Component;
