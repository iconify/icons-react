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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pn_8688wj {
  d: path("M10 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 9h18M7 15h4");
}

.zczc9ccrp {
  stroke-opacity: 0.4;
  d: path("M21 15v1a2 2 0 0 1-2 2h-5m3-3l-3 3l3 3");
}
</style><g class="nrj6p8qat"><path class="zczc9ccrp"/><path class="pn_8688wj"/></g>`,
		"fallback": "coolicons:credit-card-return-corner-duocolor",
	});
}

export default Component;
