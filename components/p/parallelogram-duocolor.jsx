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
		"content": `<style>.vx-6r860g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m19 12l-1.826 8.217a1 1 0 0 1-.976.783H4a.802.802 0 0 1-.783-.976l3.609-16.24A1 1 0 0 1 7.802 3H20c.513 0 .894.475.783.976z");
}
</style><path class="vx-6r860g"/>`,
		"fallback": "coolicons:parallelogram-duocolor",
	});
}

export default Component;
