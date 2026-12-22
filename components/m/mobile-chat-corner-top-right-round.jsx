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
		"content": `<style>.kgrzi6hyp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.11 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4v-2.898M17 8c-.64 0-1.36.36-2 1l-1 1c-.369.369-1-.262-1-1V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2z");
}
</style><path class="kgrzi6hyp"/>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-round",
	});
}

export default Component;
