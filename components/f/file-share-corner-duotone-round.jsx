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
		"content": `<style>.c5ka4ibcb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2h-2a4 4 0 0 0-3.966 3.438a3.9 3.9 0 0 0 .183 1.883c.125.362.033.764-.237 1.035l-.812.812A4 4 0 0 0 11 21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.l4gamubif {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2m8-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-2 6h4v4m0-4l-6 6");
}
</style><g class="ft5dv1b6b"><path class="c5ka4ibcb"/><path class="l4gamubif"/></g>`,
		"fallback": "coolicons:file-share-corner-duotone-round",
	});
}

export default Component;
