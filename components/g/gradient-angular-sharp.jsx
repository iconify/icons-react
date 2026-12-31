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
		"content": `<style>.kq11dnd9x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm4 9a5 5 0 1 0 10 0a5 5 0 0 0-10 0m5 0v5");
}
</style><path class="kq11dnd9x"/>`,
		"fallback": "coolicons:gradient-angular-sharp",
	});
}

export default Component;
