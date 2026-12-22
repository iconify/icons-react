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

.qg8exkcjb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H4V10l8-7l7.597 6.647M15 18h6m-3-3v6");
}

.yr-mv82jz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.939 10.4l-1.814.684a1 1 0 0 1-.107.033a4.01 4.01 0 0 0-2.785 2.519a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.099 5.777V21H4V10l8-7l7.597 6.647Z");
}
</style><g class="ft5dv1b6b"><path class="yr-mv82jz"/><path class="qg8exkcjb"/></g>`,
		"fallback": "coolicons:house-plus-corner-duotone-sharp",
	});
}

export default Component;
