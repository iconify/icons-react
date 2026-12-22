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
		"content": `<style>.vxavzfbmx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 6l5.205 1.735c1.4.467 1.538 2.394.217 3.054l-3.23 1.615a4 4 0 0 0-1.788 1.789l-1.615 3.23c-.66 1.32-2.587 1.183-3.054-.218l-3.47-10.41c-.521-1.564.966-3.051 2.53-2.53z");
}
</style><path class="vxavzfbmx"/>`,
		"fallback": "coolicons:navigation-duocolor-round",
	});
}

export default Component;
