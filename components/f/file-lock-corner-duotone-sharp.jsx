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
		"content": `<style>.ccggnpbor {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6h-2.3l-.031.061l-.021.044l-.343.697a1.5 1.5 0 0 1-.735.705a6 6 0 0 0-1.907 1.339a6 6 0 0 0-1.256 1.965a1 1 0 0 1-.227.344A3.98 3.98 0 0 0 11 17v4H5V3Zm0 5h4l-4-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.p-l8tc1rh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6m2-18l6 6m-6-6v6h6m-4 8h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="ccggnpbor"/><path class="p-l8tc1rh"/></g>`,
		"fallback": "coolicons:file-lock-corner-duotone-sharp",
	});
}

export default Component;
