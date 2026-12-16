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

.mzie-rw1r {
  d: path("M3 3L21 3L21 17L3 17L3 3ZM3 15L9 9L17 17M2 21L14 21M16 21L22 21");
}

.r7qerbc8k {
  fill: currentColor;
  d: path("M16 6.5C16.8284 6.5 17.5 7.1716 17.5 8C17.5 8.8284 16.8284 9.5 16 9.5C15.1716 9.5 14.5 8.8284 14.5 8C14.5 7.1716 15.1716 6.5 16 6.5Z");
  stroke: none;
}

.tlwk7acog {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 17C22 17.5523 21.5523 18 21 18L3 18C2.4477 18 2 17.5523 2 17L2 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="tlwk7acog"/><path class="mzie-rw1r"/><path class="r7qerbc8k"/></g>`,
		"fallback": "keyline-icons:image-alt-text-sharp-two-tone",
	});
}

export default Component;
