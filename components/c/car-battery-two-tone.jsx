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
		"content": `<style>.lrpaptc2y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 7C21.2092 7 23 8.7908 23 11L23 17C23 19.2092 21.2092 21 19 21L5 21C2.7908 21 1 19.2092 1 17L1 11C1 8.7908 2.7908 7 5 7L5 5C5 3.8954 5.8954 3 7 3L9 3C10.1046 3 11 3.8954 11 5L11 7L12 7L13 7L13 5C13 3.8954 13.8954 3 15 3L17 3C18.1046 3 19 3.8954 19 5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tz9n668qi {
  d: path("M5 8L19 8C20.6569 8 22 9.3431 22 11L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 11C2 9.3431 3.3431 8 5 8ZM6 8V5C6 4.4477 6.4477 4 7 4H9C9.5523 4 10 4.4477 10 5V8M14 8V5C14 4.4477 14.4477 4 15 4H17C17.5523 4 18 4.4477 18 5V8M8 12V16M6 14H10M14 14H18");
}
</style><g class="nrj6p8qat"><path class="lrpaptc2y"/><path class="tz9n668qi"/></g>`,
		"fallback": "keyline-icons:car-battery-two-tone",
	});
}

export default Component;
