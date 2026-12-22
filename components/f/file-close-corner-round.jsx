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
		"content": `<style>.y0o-n9b3p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h3m7-9V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-3 7l4 4m0-4l-4 4");
}
</style><path class="y0o-n9b3p"/>`,
		"fallback": "coolicons:file-close-corner-round",
	});
}

export default Component;
