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

.k-nbghb_h {
  d: path("M6 5C6 3.3431 7.3431 2 9 2C10.6569 2 12 3.3431 12 5L12 11C12 12.6569 10.6569 14 9 14C7.3431 14 6 12.6569 6 11L6 5ZM16.0009 11.0034C16.0007 11.3369 15.9767 11.6699 15.9291 12C15.4439 15.3923 12.5265 18 9 18C5.134 18 2 14.866 2 11L2 10M9 18L9 22M4 22L14 22M15.7071 1.7071L22.2929 8.2929M22.2929 1.7071L15.7071 8.2929");
}

.v5hbf_bzj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 1C11.2091 1 13 2.7909 13 5L13 11C13 13.2091 11.2091 15 9 15C6.7909 15 5 13.2091 5 11L5 5C5 2.7909 6.7909 1 9 1Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v5hbf_bzj"/><path class="k-nbghb_h"/></g>`,
		"fallback": "keyline-icons:mic-x-sharp-two-tone",
	});
}

export default Component;
