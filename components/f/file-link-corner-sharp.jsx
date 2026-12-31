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
		"content": `<style>.f5hx84v-w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h3.291M19 11V9m-6-6l6 6m-6-6v6h6m-4 12a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}
</style><path class="f5hx84v-w"/>`,
		"fallback": "coolicons:file-link-corner-sharp",
	});
}

export default Component;
