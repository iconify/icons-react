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
		"content": `<style>.aa6480w3f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-9 3a1 1 0 0 0-1 1v1l-1 1l1 1v1a1 1 0 0 0 1 1m4-6a1 1 0 0 1 1 1v1l1 1l-1 1v1a1 1 0 0 1-1 1");
}
</style><path class="aa6480w3f"/>`,
		"fallback": "coolicons:file-braces-round",
	});
}

export default Component;
