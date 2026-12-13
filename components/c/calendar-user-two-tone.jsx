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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p_wsozbvp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 11C18.1046 11 19 11.8954 19 13C19 14.1046 18.1046 15 17 15C15.8954 15 15 14.1046 15 13C15 11.8954 15.8954 11 17 11ZM12 21C12 19.3431 13.3431 18 15 18H19C20.6569 18 22 19.3431 22 21C22 21.5523 21.5523 22 21 22H13C12.4477 22 12 21.5523 12 21Z");
  stroke: none;
}

.x14i_dbbf {
  d: path("M9 21H6C4.34315 21 3 19.6569 3 18V8C3 6.34315 4.34315 5 6 5H18C19.6569 5 21 6.34315 21 8M8 3V7M16 3V7M7 11H11M17 11C18.1046 11 19 11.8954 19 13C19 14.1046 18.1046 15 17 15C15.8954 15 15 14.1046 15 13C15 11.8954 15.8954 11 17 11ZM13 21C13 19.8954 13.8954 19 15 19H19C20.1046 19 21 19.8954 21 21");
}
</style><g class="nrj6p8qat"><path class="p_wsozbvp"/><path class="x14i_dbbf"/></g>`,
		"fallback": "keyline-icons:calendar-user-two-tone",
	});
}

export default Component;
