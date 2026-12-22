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

.g3z0tdbgb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6m8-10V9m-6-6l6 6m-6-6v6h6m-2 6h4v4m0-4l-6 6");
}

.yffwp3mtd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2h-2a4 4 0 0 0-3.966 3.438a3.9 3.9 0 0 0 .183 1.883c.125.362.033.764-.237 1.035l-.812.812A4 4 0 0 0 11 21H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="yffwp3mtd"/><path class="g3z0tdbgb"/></g>`,
		"fallback": "coolicons:file-share-corner-duotone-sharp",
	});
}

export default Component;
