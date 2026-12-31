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
		"content": `<style>.aoz-icbnk {
  d: path("M6 17H3V7h4m6 0h8v8M9 3h9v4");
}

.lx_rxmrua {
  stroke-opacity: 0.4;
  d: path("M18 18v3H6v-6h9M2 2l20 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lx_rxmrua"/><path class="aoz-icbnk"/></g>`,
		"fallback": "coolicons:printer-off-duocolor-sharp",
	});
}

export default Component;
