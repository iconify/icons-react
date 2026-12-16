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

.owzprrfzq {
  fill: currentColor;
  d: path("M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM18 16L21 16C22.1046 16 23 16.8954 23 18L23 21C23 22.1046 22.1046 23 21 23L18 23C16.8954 23 16 22.1046 16 21L16 18C16 16.8954 16.8954 16 18 16ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z");
  stroke: none;
}

.zqbwiebgz {
  stroke-opacity: 0.4;
  d: path("M7 4.5L17 4.5M19.5 7L19.5 17M17 19.5L7 19.5M4.5 17L4.5 7");
}
</style><g class="nrj6p8qat"><path class="zqbwiebgz"/><path class="owzprrfzq"/></g>`,
		"fallback": "keyline-icons:vector-square-duotone",
	});
}

export default Component;
