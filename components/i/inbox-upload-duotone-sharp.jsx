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
		"content": `<style>.canob5mxf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 13h5l2 2h4l2-2h5v8H3Z");
}

.cjo2gjb7q {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h5l2 2h4l2-2h5v8H3zm2-6l-2 6m16-6l2 6m-6-7l-3-3l-3 3m3-3v8");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="canob5mxf"/><path class="cjo2gjb7q"/></g>`,
		"fallback": "coolicons:inbox-upload-duotone-sharp",
	});
}

export default Component;
