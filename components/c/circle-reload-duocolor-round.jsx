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
		"content": `<style>.c3iwoez4f {
  stroke-opacity: 0.4;
  d: path("M15 10a3.605 3.605 0 0 0-6 0m2 0H9V8m0 6a3.605 3.605 0 0 0 6 0m-2 0h2v2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q_a5zcbnk {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0");
}
</style><g class="nrj6p8qat"><path class="c3iwoez4f"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:circle-reload-duocolor-round",
	});
}

export default Component;
