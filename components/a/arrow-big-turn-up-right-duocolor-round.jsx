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
		"content": `<style>.q3ub_8bbm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21c2-3 5-7 8-7a2 2 0 0 1 2 2v1c0 .738.631 1.369 1 1l6-6a1.414 1.414 0 0 0 0-2l-6-6c-.369-.369-1 .262-1 1v1a2 2 0 0 1-2 2c-5 0-7 5-8 13");
}
</style><path class="q3ub_8bbm"/>`,
		"fallback": "coolicons:arrow-big-turn-up-right-duocolor-round",
	});
}

export default Component;
