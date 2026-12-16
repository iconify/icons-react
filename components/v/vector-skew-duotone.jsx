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
		"content": `<style>.feo9ev_-k {
  stroke-opacity: 0.4;
  d: path("M12 4.5L17 4.5M18.6667 7L15.3333 17M12 19.5L7 19.5M5.3333 17L8.6667 7");
}

.i-xyc6bub {
  fill: currentColor;
  d: path("M8 1L11 1C12.1046 1 13 1.8954 13 3L13 6C13 7.1046 12.1046 8 11 8L8 8C6.8954 8 6 7.1046 6 6L6 3C6 1.8954 6.8954 1 8 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM13 16L16 16C17.1046 16 18 16.8954 18 18L18 21C18 22.1046 17.1046 23 16 23L13 23C11.8954 23 11 22.1046 11 21L11 18C11 16.8954 11.8954 16 13 16ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="feo9ev_-k"/><path class="i-xyc6bub"/></g>`,
		"fallback": "keyline-icons:vector-skew-duotone",
	});
}

export default Component;
