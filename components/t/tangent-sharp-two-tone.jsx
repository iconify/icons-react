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

.m09--y8rn {
  fill: currentColor;
  d: path("M4 7C4 7.8284 3.3284 8.5 2.5 8.5C1.6716 8.5 1 7.8284 1 7C1 6.1716 1.6716 5.5 2.5 5.5C3.3284 5.5 4 6.1716 4 7ZM23 7C23 7.8284 22.3284 8.5 21.5 8.5C20.6716 8.5 20 7.8284 20 7C20 6.1716 20.6716 5.5 21.5 5.5C22.3284 5.5 23 6.1716 23 7Z");
  stroke: none;
}

.qv4mtv4rt {
  d: path("M7 5L11 5L11 9L7 9ZM7 7L2.5 7M11 7L21.5 7M8.5995 9C7.8924 9.7071 5.5 11.5 3 19L2.7721 19.6838M9.2396 9C11.0284 9.8944 16 12.75 19 19L19.2723 19.5673");
}

.s0mbb6amz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 4L11 4C11.5523 4 12 4.4477 12 5L12 9C12 9.5523 11.5523 10 11 10L7 10C6.4477 10 6 9.5523 6 9L6 5C6 4.4477 6.4477 4 7 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="s0mbb6amz"/><path class="qv4mtv4rt"/><path class="m09--y8rn"/></g>`,
		"fallback": "keyline-icons:tangent-sharp-two-tone",
	});
}

export default Component;
