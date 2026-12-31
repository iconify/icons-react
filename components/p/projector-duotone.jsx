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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.j-_2iy1az {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M18 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h5m-3 4v2m0 4l-1 2m11-2l1 2M10 8a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01");
}

.shwpmbcop {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h5a4 4 0 0 1 8 0");
}
</style><g class="ft5dv1b6b"><path class="shwpmbcop"/><path class="j-_2iy1az"/></g>`,
		"fallback": "coolicons:projector-duotone",
	});
}

export default Component;
