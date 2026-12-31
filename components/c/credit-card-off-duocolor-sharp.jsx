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
		"content": `<style>.btmvorbqc {
  d: path("M20 19H3V5h3m6 0h9v9M3 9h7m6 0h5");
}

.cl7qrcbzg {
  stroke-opacity: 0.4;
  d: path("M7 15h4M3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cl7qrcbzg"/><path class="btmvorbqc"/></g>`,
		"fallback": "coolicons:credit-card-off-duocolor-sharp",
	});
}

export default Component;
