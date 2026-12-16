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
		"content": `<style>.j_zp5n37c {
  d: path("M9 2L12 5L15 2M9 22L12 19L15 22M2 9L5 12L2 15M22 9L19 12L22 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s2za2ac_m {
  fill: currentColor;
  d: path("M8 10C8 8.8954 8.8954 8 10 8L14 8C15.1046 8 16 8.8954 16 10L16 14C16 15.1046 15.1046 16 14 16L10 16C8.8954 16 8 15.1046 8 14L8 10Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="s2za2ac_m"/><path class="j_zp5n37c"/></g>`,
		"fallback": "keyline-icons:compress-fill",
	});
}

export default Component;
