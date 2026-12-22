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
		"content": `<style>.mzhlvrbns {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.536M19 12.128V9m-6-6l6 6m-6-6v6h6m-4 9l2 2l4-4");
}
</style><path class="mzhlvrbns"/>`,
		"fallback": "coolicons:file-check-corner-sharp",
	});
}

export default Component;
