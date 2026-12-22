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
		"content": `<style>.c95b_ey7h {
  d: path("m17 7l5 5l-5 5M7 17l-5-5l5-5");
}

.k84k8kbft {
  stroke-opacity: 0.4;
  d: path("m14 3l-4 18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="k84k8kbft"/><path class="c95b_ey7h"/></g>`,
		"fallback": "coolicons:code-alt-duocolor-round",
	});
}

export default Component;
