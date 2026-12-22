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
		"content": `<style>.bkg8oqjka {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 9h4V5m0 4L3 3m16 6h-4V5m0 4l6-6m-2 12h-4v4m0-4l6 6M5 15h4v4m0-4l-6 6");
}
</style><path class="bkg8oqjka"/>`,
		"fallback": "coolicons:shrink-alt-duocolor-sharp",
	});
}

export default Component;
