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
		"content": `<style>.cxecu9bcz {
  d: path("M13 8V15H19.101L21.054 20.67M13 11H18M2 4H9M2 8H6");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t4dc8qotq {
  stroke-opacity: 0.4;
  d: path("M17.079 19.43L16.694 19.73C15.639 20.55 14.339 21 13 21C9.686 21 7 18.31 7 15C7 13.22 7.773 11.63 9 10.53L9.333 10.23");
}

.ti1mq8t9o {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M15 4C15 5.1 14.105 6 13 6C11.895 6 11 5.1 11 4C11 2.9 11.895 2 13 2C14.105 2 15 2.9 15 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="t4dc8qotq"/><path class="cxecu9bcz"/><path clip-rule="evenodd" class="ti1mq8t9o"/></g>`,
		"fallback": "keyline-icons:wheelchair-fast-sharp-two-tone",
	});
}

export default Component;
