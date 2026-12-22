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
		"content": `<style>.dmt1-zbkj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.583-5.417M16 15v6m4-6v6");
}

.ft5dv1b6b {
  fill: none;
}

.qx0eb7bzx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-1.707 9.555l.07.037l.069.038l.068.039l.5-.855V21H3a6 6 0 0 1 8.583-5.417l-.431.902l.071.035Z");
}
</style><g class="ft5dv1b6b"><path class="qx0eb7bzx"/><path class="dmt1-zbkj"/></g>`,
		"fallback": "coolicons:user-pause-corner-duotone-sharp",
	});
}

export default Component;
