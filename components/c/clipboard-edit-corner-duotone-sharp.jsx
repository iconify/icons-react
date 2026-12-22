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

.k-9w78adl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h5m9-11V5h-4M9 5V3h6v2M9 5v2h6V5m-1 16v-3l4-4l3 3l-4 4Z");
}

.lu0fy_w3e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 5v5.12a4 4 0 0 0-3.832 1.048l-4 4A4 4 0 0 0 10 18v3H5V5Zm-5 13l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="lu0fy_w3e"/><path class="k-9w78adl"/></g>`,
		"fallback": "coolicons:clipboard-edit-corner-duotone-sharp",
	});
}

export default Component;
