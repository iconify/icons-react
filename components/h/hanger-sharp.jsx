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
		"content": `<style>.c_4awli-p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 12l9 8H3ZM9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}
</style><path class="c_4awli-p"/>`,
		"fallback": "coolicons:hanger-sharp",
	});
}

export default Component;
