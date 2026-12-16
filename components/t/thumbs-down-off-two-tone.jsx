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
		"content": `<style>.kcj66jthn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M16.4246 16.4246L15.3489 20.7276C15.015 22.0631 13.8151 23 12.4384 23L10.7656 23C9.2526 23 7.9764 21.8734 7.7887 20.3721L7.1172 15L4 15C2.3431 15 1 13.6569 1 12C1 11.6403 1.0647 11.2835 1.191 10.9466L3.8516 3.8516L16.4246 16.4246ZM20 1C21.6569 1 23 2.3431 23 4L23 12C23 13.6569 21.6569 15 20 15L19.6569 15C19.3916 15 19.1373 14.8946 18.9497 14.7071L6.9497 2.7071C6.6637 2.4211 6.5782 1.991 6.733 1.6173C6.8878 1.2436 7.2524 1 7.6569 1L20 1Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u76vcqb3e {
  d: path("M15.6 15.6L14.3787 20.4851C14.1561 21.3754 13.3562 22 12.4384 22L10.7656 22C9.7569 22 8.9061 21.2489 8.781 20.2481L8 14L4 14C2.8954 14 2 13.1046 2 12C2 11.7602 2.0431 11.5223 2.1273 11.2978L4.6283 4.6283M2 2L22 22");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="kcj66jthn"/><path class="u76vcqb3e"/></g>`,
		"fallback": "keyline-icons:thumbs-down-off-two-tone",
	});
}

export default Component;
