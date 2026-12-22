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
		"content": `<style>.u62f3bb9n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h8.293M13 3l6 6m-6-6v6h6m-3 7a2 2 0 1 1 2 2m0 3h.01");
}
</style><path class="u62f3bb9n"/>`,
		"fallback": "coolicons:file-help-corner-sharp",
	});
}

export default Component;
