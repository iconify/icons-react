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
		"content": `<style>.it1r6-b_j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2m8-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m2 6l-6 6m0-6h.01M21 21h-.01");
}
</style><path class="it1r6-b_j"/>`,
		"fallback": "coolicons:file-percent-corner-round",
	});
}

export default Component;
