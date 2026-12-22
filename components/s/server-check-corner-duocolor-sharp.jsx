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

.od7xn2l_w {
  d: path("M3 4h18v6H3zm8.127 16H3v-6h9.355M7 7zm0 10z");
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="od7xn2l_w"/></g>`,
		"fallback": "coolicons:server-check-corner-duocolor-sharp",
	});
}

export default Component;
