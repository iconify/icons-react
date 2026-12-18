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
		"content": `<style>.a-ljtccnt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M1.7071 1.7071L15 15L15 22C15 22.5523 14.5523 23 14 23L2 23C1.4477 23 1 22.5523 1 22L1 2.4142L1.7071 1.7071ZM19 5L21 5L21 3L23 3L23 10C23 10.5523 22.5523 11 22 11L21 11L21 15.3431L19 15.3431L19 11L18 11C17.4477 11 17 10.5523 17 10L17 3L19 3L19 5ZM4.7426 1L14 1C14.5523 1 15 1.4477 15 2L15 11.2574L4.7426 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tkb9i5bvu {
  d: path("M14 14L14 22L2 22L2 2.4142M14 22L21.5858 22M14 17L17 17M8.5714 8.5714L6 12L10 12L6.7 16.4M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="a-ljtccnt"/><path class="tkb9i5bvu"/></g>`,
		"fallback": "keyline-icons:ev-charger-off-sharp-two-tone",
	});
}

export default Component;
