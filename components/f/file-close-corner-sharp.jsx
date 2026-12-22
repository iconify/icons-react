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
		"content": `<style>.cwk6qdbkk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h7m7-9V9m-6-6l6 6m-6-6v6h6m-3 7l4 4m0-4l-4 4");
}
</style><path class="cwk6qdbkk"/>`,
		"fallback": "coolicons:file-close-corner-sharp",
	});
}

export default Component;
