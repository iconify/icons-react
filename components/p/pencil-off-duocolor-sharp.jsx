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
		"content": `<style>.a745wvbom {
  stroke-opacity: 0.4;
  d: path("M8 20H4v-4M2 3l19 19");
}

.l0nbo_bmb {
  d: path("m4 16l5.5-5.5M13 7l3-3l4 4l-3 3m-3.5 3.5L8 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a745wvbom"/><path class="l0nbo_bmb"/></g>`,
		"fallback": "coolicons:pencil-off-duocolor-sharp",
	});
}

export default Component;
