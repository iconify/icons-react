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
		"content": `<style>.ct5wizbqf {
  stroke-opacity: 0.4;
  d: path("M10 12h6v2a3 3 0 0 1-3 3h-3Zm0 5l-3-3m3-2V8m3 4V7m3 5V9");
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
</style><g class="nrj6p8qat"><path class="ct5wizbqf"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:circle-hand-duocolor-sharp",
	});
}

export default Component;
