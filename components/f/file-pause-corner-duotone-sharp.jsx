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
		"content": `<style>.b5dxxw4-u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2h-3a4 4 0 0 0-4 4v6H5V3Zm0 5h4l-4-4Z");
}

.f5fkpeb-r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h7m7-10V9m-6-6l6 6m-6-6v6h6m-3 6v6m4-6v6");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="b5dxxw4-u"/><path class="f5fkpeb-r"/></g>`,
		"fallback": "coolicons:file-pause-corner-duotone-sharp",
	});
}

export default Component;
