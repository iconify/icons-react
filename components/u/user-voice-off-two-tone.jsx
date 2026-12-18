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
		"content": `<style>.ay52-cb3o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.5648 16.5648C16.8462 17.3232 17 18.1436 17 19L17 20C17 21.1046 16.1046 22 15 22L3 22C1.8954 22 1 21.1046 1 20L1 19C1 15.134 4.134 12 8 12L10 12C10.8564 12 11.6768 12.1538 12.4352 12.4352ZM6.8616 2.619C7.4801 2.227 8.2135 2 9 2C11.2091 2 13 3.7909 13 6C13 6.7864 12.773 7.5199 12.381 8.1384Z");
  stroke: none;
}

.b4egwjnrn {
  stroke-opacity: 0.4;
  d: path("M17.4853 3C17.8259 3.9635 18 4.978 18 6C18 7.022 17.8259 8.0365 17.4853 9M21.6491 3C21.8822 3.983 22 4.9898 22 6C22 8.282 21.3993 10.5238 20.2583 12.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z3etgv1rh {
  d: path("M8 13L10 13C13.3137 13 16 15.6863 16 19L16 20C16 20.5523 15.5523 21 15 21L3 21C2.4477 21 2 20.5523 2 20L2 19C2 15.6863 4.6863 13 8 13ZM2 2L22 22");
}
</style><g class="nrj6p8qat"><path class="ay52-cb3o"/><path class="z3etgv1rh"/><path class="b4egwjnrn"/></g>`,
		"fallback": "keyline-icons:user-voice-off-two-tone",
	});
}

export default Component;
