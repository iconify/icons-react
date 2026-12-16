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
		"content": `<style>.mu04s7jus {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 13C2 11.3431 3.3431 10 5 10L11 10C12.6569 10 14 11.3431 14 13L14 19C14 20.6569 12.6569 22 11 22L5 22C3.3431 22 2 20.6569 2 19L2 13Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xc3b-_bgw {
  d: path("M16 8L20.4 3.6M17 3L20.5 3C20.7761 3 21 3.2239 21 3.5L21 7");
}

.z4bp9udqy {
  stroke-opacity: 0.4;
  d: path("M3 6L3 6C3 4.3431 4.3431 3 6 3L6 3M10 3L13 3M21 11L21 14M21 18L21 18C21 19.6569 19.6569 21 18 21L18 21");
}
</style><g class="nrj6p8qat"><path class="mu04s7jus"/><path class="z4bp9udqy"/><path class="xc3b-_bgw"/></g>`,
		"fallback": "keyline-icons:scale-up-duotone",
	});
}

export default Component;
