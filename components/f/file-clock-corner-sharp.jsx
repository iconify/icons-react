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
		"content": `<style>.jcw77mjid {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5.25M13 3l6 6m-6-6v6h6m-5 9a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><path class="jcw77mjid"/>`,
		"fallback": "coolicons:file-clock-corner-sharp",
	});
}

export default Component;
