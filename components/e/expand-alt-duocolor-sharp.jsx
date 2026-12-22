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
		"content": `<style>.ta6c2ebba {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 3H3v4m0-4l6 6m8-6h4v4m0-4l-6 6m2 12h4v-4m0 4l-6-6m-8 6H3v-4m0 4l6-6");
}
</style><path class="ta6c2ebba"/>`,
		"fallback": "coolicons:expand-alt-duocolor-sharp",
	});
}

export default Component;
