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

.p6lvi-kxl {
  d: path("M11 20L2 20L2 4L22 4L22 8M6.5 8.38L11.813 12L6.5 15.62L6.5 8.38ZM18 10C19.1046 10 20 10.8954 20 12C20 13.1046 19.1046 14 18 14C16.8954 14 16 13.1046 16 12C16 10.8954 16.8954 10 18 10ZM14 21L14 20C14 18.8954 14.8954 18 16 18L20 18C21.1046 18 22 18.8954 22 20L22 21");
}

.rwa_eabgf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.5 8.38L11.813 12L6.5 15.62L6.5 8.38ZM18 9C19.6569 9 21 10.3431 21 12C21 13.6569 19.6569 15 18 15C16.3431 15 15 13.6569 15 12C15 10.3431 16.3431 9 18 9ZM13 21L13 20C13 18.3431 14.3431 17 16 17L20 17C21.6569 17 23 18.3431 23 20L23 21L13 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="rwa_eabgf"/><path class="p6lvi-kxl"/></g>`,
		"fallback": "keyline-icons:video-user-sharp-two-tone",
	});
}

export default Component;
