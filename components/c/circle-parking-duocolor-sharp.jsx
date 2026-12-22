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

.q_a5zcbnk {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0");
}

.t4-v6gb5a {
  stroke-opacity: 0.4;
  d: path("M9 17V7h3a3 3 0 0 1 0 6H9");
}
</style><g class="nrj6p8qat"><path class="t4-v6gb5a"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:circle-parking-duocolor-sharp",
	});
}

export default Component;
