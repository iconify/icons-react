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
		"content": `<style>.a89oerb6s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z");
  stroke: none;
}

.h32txmb3v {
  d: path("M18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM17 4.5L8.5 4.5C6.2909 4.5 4.5 6.2909 4.5 8.5L4.5 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a89oerb6s"/><path class="h32txmb3v"/></g>`,
		"fallback": "keyline-icons:vector-path-two-tone",
	});
}

export default Component;
