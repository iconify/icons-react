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
		"content": `<style>.dax2p4b0u {
  stroke-opacity: 0.4;
  d: path("m15 18l2 2l4-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z_fc13ugn {
  d: path("M11.536 21H4V10l8-7l8 7v2");
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="z_fc13ugn"/></g>`,
		"fallback": "coolicons:house-check-corner-duocolor-sharp",
	});
}

export default Component;
