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
		"content": `<style>.zkjnlci8q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m18 9l3 10h-7l-2-5l-2 5H3L6 9m0 0V5h12v4M6 9h12");
}
</style><path class="zkjnlci8q"/>`,
		"fallback": "coolicons:shorts-sharp",
	});
}

export default Component;
