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
		"content": `<style>.lmnphsste {
  d: path("M15.284 9.284a4 4 0 0 0-5.568-5.568");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ul8cojbtp {
  stroke-opacity: 0.4;
  d: path("M6 21a6 6 0 1 1 12 0M2 2l20 20");
}
</style><g class="nrj6p8qat"><path class="ul8cojbtp"/><path class="lmnphsste"/></g>`,
		"fallback": "coolicons:user-off-duocolor-round",
	});
}

export default Component;
