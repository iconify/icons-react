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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.i7ifcccqm {
  d: path("M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z");
}

.rpbcb6s9a {
  fill: currentColor;
  d: path("M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z");
  stroke: none;
}

.ur2pv8b4p {
  stroke-opacity: 0.4;
  d: path("M11.386 21L3 21L3 5L21 5L21 11M6 11L12 11M8 2L8 8M16 2L16 8");
}
</style><g class="gp_8x1bzb"><path class="ur2pv8b4p"/><path class="rpbcb6s9a"/><path class="i7ifcccqm"/></g>`,
		"fallback": "keyline-icons:calendar-heart-sharp-duotone",
	});
}

export default Component;
