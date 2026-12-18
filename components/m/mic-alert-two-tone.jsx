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
		"content": `<style>.fnxbg_b5q {
  fill: currentColor;
  d: path("M21 7C21.5523 7 22 7.4477 22 8C22 8.5523 21.5523 9 21 9C20.4477 9 20 8.5523 20 8C20 7.4477 20.4477 7 21 7Z");
  stroke: none;
}

.i80bykqjc {
  d: path("M7 5C7 3.3431 8.3431 2 10 2L10 2C11.6569 2 13 3.3431 13 5L13 11C13 12.6569 11.6569 14 10 14L10 14C8.3431 14 7 12.6569 7 11L7 5ZM17 11C17 14.866 13.866 18 10 18C6.134 18 3 14.866 3 11M10 18L10 22M6 22L14 22M21 2V4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.stv4_ubug {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 5C6 2.7909 7.7909 1 10 1L10 1C12.2091 1 14 2.7909 14 5L14 11C14 13.2091 12.2091 15 10 15L10 15C7.7909 15 6 13.2091 6 11L6 5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="stv4_ubug"/><path class="i80bykqjc"/><path class="fnxbg_b5q"/></g>`,
		"fallback": "keyline-icons:mic-alert-two-tone",
	});
}

export default Component;
