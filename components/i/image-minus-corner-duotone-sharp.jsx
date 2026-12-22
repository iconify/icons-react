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

.k98xowboa {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 13h-6a3.998 3.998 0 0 0-2.645 7v1H3V3h18Z");
}

.yeue24bpr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H3V3h18v10M3 16l5-5l3.675 3.675M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 9h6");
}
</style><g class="ft5dv1b6b"><path class="k98xowboa"/><path class="yeue24bpr"/></g>`,
		"fallback": "coolicons:image-minus-corner-duotone-sharp",
	});
}

export default Component;
