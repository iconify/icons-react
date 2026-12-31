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
		"content": `<style>.b2pj66mnh {
  stroke-opacity: 0.4;
  d: path("M14 3v4m-2-2h4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xdo1io1wx {
  d: path("M3 7v14m0-10h18v10M3 18h18M7 11v7");
}
</style><g class="nrj6p8qat"><path class="b2pj66mnh"/><path class="xdo1io1wx"/></g>`,
		"fallback": "coolicons:hospital-bed-duocolor-sharp",
	});
}

export default Component;
