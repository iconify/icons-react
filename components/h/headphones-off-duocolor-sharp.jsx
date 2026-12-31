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
		"content": `<style>.iylaidbqr {
  d: path("M5 12a7 7 0 0 1 12.425-4.425M6 19H3v-7h5v5m11-5h2v7h-5v-4");
}

.kxc91hwku {
  stroke-opacity: 0.4;
  d: path("M3 22L22 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="kxc91hwku"/><path class="iylaidbqr"/></g>`,
		"fallback": "coolicons:headphones-off-duocolor-sharp",
	});
}

export default Component;
