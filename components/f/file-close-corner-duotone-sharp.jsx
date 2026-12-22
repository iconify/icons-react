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

.gs6c1qutu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v3h-2.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H5V3Zm0 5h4l-4-4Z");
}

.lvl2cbb6l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h7m7-9V9m-6-6l6 6m-6-6v6h6m-3 7l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="gs6c1qutu"/><path class="lvl2cbb6l"/></g>`,
		"fallback": "coolicons:file-close-corner-duotone-sharp",
	});
}

export default Component;
