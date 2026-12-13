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
		"content": `<style>.l95y-v2jd {
  d: path("M2 2L22 2M4 2L4 18C4 19.1046 4.8954 20 6 20L18 20C19.1046 20 20 19.1046 20 18L20 2M12 2L12 15M4 15L20 15M8 8L8 10M16 8L16 10M7 20L7 22M17 20L17 22");
}

.lsskd-r6x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lsskd-r6x"/><path class="l95y-v2jd"/></g>`,
		"fallback": "keyline-icons:wardrobe-two-tone",
	});
}

export default Component;
