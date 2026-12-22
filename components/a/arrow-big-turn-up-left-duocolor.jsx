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
		"content": `<style>.s16axe3gu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 21c-2-3-5-7-8-7h-1a1 1 0 0 0-1 1v3c0 .369-.631.369-1 0l-6-6a1.414 1.414 0 0 1 0-2l6-6c.369-.369 1-.369 1 0v3a1 1 0 0 0 1 1h1c5 0 7 5 8 13");
}
</style><path class="s16axe3gu"/>`,
		"fallback": "coolicons:arrow-big-turn-up-left-duocolor",
	});
}

export default Component;
