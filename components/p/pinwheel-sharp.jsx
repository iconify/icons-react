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
		"content": `<style>.id66mobql {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4ZM3 12a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4Zm9 9a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4m0-9a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4m0-9v18");
}
</style><path class="id66mobql"/>`,
		"fallback": "coolicons:pinwheel-sharp",
	});
}

export default Component;
