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

.tiv3o3wyn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M15.353 11c-.069.048-.126.109-.185.168l-4 4A4 4 0 0 0 10 18v1H3V5h18v6ZM14 18l4-4l3 3l-4 4h-3Z");
}

.wf8-v6ewi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v6M3 5l6 6h6l6-6m-7 16v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="tiv3o3wyn"/><path class="wf8-v6ewi"/></g>`,
		"fallback": "coolicons:mail-edit-corner-duotone-sharp",
	});
}

export default Component;
