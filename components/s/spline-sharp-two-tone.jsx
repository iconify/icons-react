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
		"content": `<style>.c7hy-nbxr {
  fill: currentColor;
  d: path("M16 15.5C16.8284 15.5 17.5 16.1716 17.5 17C17.5 17.8284 16.8284 18.5 16 18.5C15.1716 18.5 14.5 17.8284 14.5 17C14.5 16.1716 15.1716 15.5 16 15.5ZM8 5.5C8.8284 5.5 9.5 6.1716 9.5 7C9.5 7.8284 8.8284 8.5 8 8.5C7.1716 8.5 6.5 7.8284 6.5 7C6.5 6.1716 7.1716 5.5 8 5.5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pqbdnpbvh {
  d: path("M2 14L7 14L7 19L2 19L2 14ZM17 5L22 5L22 10L17 10L17 5ZM7 16.5C15.5 16.5 8.5 7.5 17 7.5");
}

.t2im12b4o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 13L7 13C7.5523 13 8 13.4477 8 14L8 19C8 19.5523 7.5523 20 7 20L2 20C1.4477 20 1 19.5523 1 19L1 14C1 13.4477 1.4477 13 2 13ZM17 4L22 4C22.5523 4 23 4.4477 23 5L23 10C23 10.5523 22.5523 11 22 11L17 11C16.4477 11 16 10.5523 16 10L16 5C16 4.4477 16.4477 4 17 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="t2im12b4o"/><path class="pqbdnpbvh"/><path class="c7hy-nbxr"/></g>`,
		"fallback": "keyline-icons:spline-sharp-two-tone",
	});
}

export default Component;
