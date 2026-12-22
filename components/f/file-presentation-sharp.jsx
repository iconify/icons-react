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
		"content": `<style>.dhs1-b-xd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v14h14V9m-6-6l6 6m-6-6v6h6m-7 8l-4 4m4-4l4 4");
}
</style><path class="dhs1-b-xd"/>`,
		"fallback": "coolicons:file-presentation-sharp",
	});
}

export default Component;
