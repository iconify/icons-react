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
		"content": `<style>.oia3_db-v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6m8-10V9m-6-6l6 6m-6-6v6h6m2 6l-6 6m0-6h.01M21 21h-.01");
}
</style><path class="oia3_db-v"/>`,
		"fallback": "coolicons:file-percent-corner-sharp",
	});
}

export default Component;
