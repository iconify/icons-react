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
		"content": `<style>.kghedbc4v {
  stroke-opacity: 0.4;
  d: path("M7 11L4 8m3 5H3m5 3l-3 3m12-8l3-3M3 2l19 19");
}

.msqsmub0y {
  d: path("M17 11V7h-3M7 6v7a5 5 0 0 0 9.392 2.392M11.129 4.129A3 3 0 0 1 15 7m-3 4v7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="kghedbc4v"/><path class="msqsmub0y"/></g>`,
		"fallback": "coolicons:bug-off-duocolor-sharp",
	});
}

export default Component;
