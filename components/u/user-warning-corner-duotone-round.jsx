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

.ps3gw0blx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m1 13.584V21H3a5.999 5.999 0 0 1 10.287-4.198l-.704.689l-.007.014Z");
}

.x3ff0qsyo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 10.287-4.198M18 15v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="ps3gw0blx"/><path class="x3ff0qsyo"/></g>`,
		"fallback": "coolicons:user-warning-corner-duotone-round",
	});
}

export default Component;
