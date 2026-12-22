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
		"content": `<style>.iwc612b7l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6m8-10V9m-6-6l6 6m-6-6v6h6m-2 6h4v4m0-4l-6 6");
}
</style><path class="iwc612b7l"/>`,
		"fallback": "coolicons:file-share-corner-sharp",
	});
}

export default Component;
