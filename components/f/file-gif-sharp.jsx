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
		"content": `<style>.kzv3fbbpu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M8 15H6c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2v-3H7m5-3v6m4 0v-6h4m-4 3h3");
}
</style><path class="kzv3fbbpu"/>`,
		"fallback": "coolicons:file-gif-sharp",
	});
}

export default Component;
