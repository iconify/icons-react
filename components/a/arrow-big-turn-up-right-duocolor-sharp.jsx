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
		"content": `<style>.dc92gf_pc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21c2-3 5-7 8-7h2v5l8-8l-8-8v5h-2c-5 0-7 5-8 13");
}
</style><path class="dc92gf_pc"/>`,
		"fallback": "coolicons:arrow-big-turn-up-right-duocolor-sharp",
	});
}

export default Component;
