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
		"content": `<style>.uq5y94-wx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 6h9a3 3 0 0 1 3 3c0 2-2.4 3-6 3m0 0l6 6H9m-6-6a6 6 0 1 0 12 0a6 6 0 0 0-12 0");
}
</style><path class="uq5y94-wx"/>`,
		"fallback": "coolicons:openrouter-sharp",
	});
}

export default Component;
