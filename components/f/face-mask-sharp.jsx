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
		"content": `<style>.vrtn7v-ak {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 6l5.368-1.79a2 2 0 0 1 1.264 0L18 6v7l-4.048 4.722a2.57 2.57 0 0 1-3.904 0L6 13zm3 3h6m-5 4h4M6 7H5c-1.1 0-2 .9-2 2v1c0 1.1.9 2 2 2h1m12-5h1c1.1 0 2 .9 2 2v1c0 1.1-.9 2-2 2h-1");
}
</style><path class="vrtn7v-ak"/>`,
		"fallback": "coolicons:face-mask-sharp",
	});
}

export default Component;
