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

.tcbpsmk5o {
  stroke-opacity: 0.4;
  d: path("m10.748 9.668l1 1.5a1.5 1.5 0 0 1 0 1.664l-1 1.5C9.925 15.567 8 14.984 8 13.5v-3c0-1.484 1.925-2.067 2.748-.832M16 9v6");
}
</style><g class="nrj6p8qat"><path class="tcbpsmk5o"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:circle-skip-forward-duocolor-round",
	});
}

export default Component;
