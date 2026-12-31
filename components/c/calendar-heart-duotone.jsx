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
		"content": `<style>.i7ifcccqm {
  d: path("M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rpbcb6s9a {
  fill: currentColor;
  d: path("M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z");
  stroke: none;
}

.xpuzi9_js {
  stroke-opacity: 0.4;
  d: path("M10 21L6 21C4.3431 21 3 19.6569 3 18L3 8C3 6.3431 4.3431 5 6 5L18 5C19.6569 5 21 6.3431 21 8L21 10M7 11L11 11M8 3L8 7M16 3L16 7");
}
</style><g class="nrj6p8qat"><path class="xpuzi9_js"/><path class="rpbcb6s9a"/><path class="i7ifcccqm"/></g>`,
		"fallback": "keyline-icons:calendar-heart-duotone",
	});
}

export default Component;
