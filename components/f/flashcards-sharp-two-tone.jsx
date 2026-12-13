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
		"content": `<style>.abepzdbfd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 14.5L15 22C15 22.5523 14.5523 23 14 23L2 23C1.4477 23 1 22.5523 1 22L1 7C1 6.4477 1.4477 6 2 6L14 6C14.5523 6 15 6.4477 15 7L15 14.5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.h26vbk4dv {
  d: path("M2 7L14 7L14 22L2 22L2 7ZM10.3038 2.9897L10.5505 2L22 4.8547L18.3712 19.4091");
}
</style><g class="gp_8x1bzb"><path class="abepzdbfd"/><path class="h26vbk4dv"/></g>`,
		"fallback": "keyline-icons:flashcards-sharp-two-tone",
	});
}

export default Component;
