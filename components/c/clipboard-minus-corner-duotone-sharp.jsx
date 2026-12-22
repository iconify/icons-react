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

.oznb3_byh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 13h-4a3.998 3.998 0 0 0-2.645 7v1H5V5h14Z");
}

.y5k1xxxpm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h7.355M19 13V5h-4M9 5V3h6v2M9 5v2h6V5m0 12h6");
}
</style><g class="ft5dv1b6b"><path class="oznb3_byh"/><path class="y5k1xxxpm"/></g>`,
		"fallback": "coolicons:clipboard-minus-corner-duotone-sharp",
	});
}

export default Component;
