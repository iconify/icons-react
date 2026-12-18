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
		"content": `<style>.g9do79-jr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 2C14 1.4477 14.4477 1 15 1L18 1C20.2091 1 22 2.7909 22 5L22 19C22 21.2091 20.2091 23 18 23L10 23C7.7909 23 6 21.2091 6 19L6 12C6 11.4477 6.4477 11 7 11L13 11C13.5523 11 14 10.5523 14 10L14 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u280lj_cm {
  d: path("M3 3.5L3 6.5M7 2L7 8M11 3.5L11 6.5M11 14L15 14M11 18L17 18");
}
</style><g class="nrj6p8qat"><path class="g9do79-jr"/><path class="u280lj_cm"/></g>`,
		"fallback": "keyline-icons:transcript-duotone",
	});
}

export default Component;
