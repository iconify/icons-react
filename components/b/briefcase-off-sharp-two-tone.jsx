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

.m8bsb0b9p {
  d: path("M2 10.5C4.0312 11.6425 8.1252 12.2049 12.1871 12.1871M9.5 12.1132L9.5 15.5L14.5 15.5L14.5 14.5M21 21L2 21L2 6.5L6.5 6.5M1.7071 1.7071L22.2929 22.2929");
}

.n9y40cbmq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M22 22L2 22C1.4477 22 1 21.5523 1 21L1 6.5C1 5.9477 1.4477 5.5 2 5.5L5.5 5.5ZM16.75 5.5L22 5.5C22.5523 5.5 23 5.9477 23 6.5L23 19.3431L9.1569 5.5L14.75 5.5L14.75 4L8.25 4L8.25 2L15.75 2C16.3023 2 16.75 2.4477 16.75 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="n9y40cbmq"/><path class="m8bsb0b9p"/></g>`,
		"fallback": "keyline-icons:briefcase-off-sharp-two-tone",
	});
}

export default Component;
