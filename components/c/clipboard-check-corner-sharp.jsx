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
		"content": `<style>.aq5gbs3jc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h6.536M19 12.128V5h-4M9 5V3h6v2M9 5v2h6V5m0 13l2 2l4-4");
}
</style><path class="aq5gbs3jc"/>`,
		"fallback": "coolicons:clipboard-check-corner-sharp",
	});
}

export default Component;
