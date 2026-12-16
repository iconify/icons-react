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
		"content": `<style>.n-5ir5brt {
  stroke-opacity: 0.4;
  d: path("M17 4.5L8.5 4.5C6.2909 4.5 4.5 6.2909 4.5 8.5L4.5 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o4ckggbut {
  fill: currentColor;
  d: path("M18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="n-5ir5brt"/><path class="o4ckggbut"/></g>`,
		"fallback": "keyline-icons:vector-path-duotone",
	});
}

export default Component;
