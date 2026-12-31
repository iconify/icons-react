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
		"content": `<style>.h_-9-sbfh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.955 5.801a6.5 6.5 0 0 0-7.584 9.449C7.171 16.636 4.6 19.4 3 21m7.045-2.801a6.5 6.5 0 0 0 7.584-9.449C16.829 7.364 19.4 4.6 21 3M9.737 14.263L21 3");
}
</style><path class="h_-9-sbfh"/>`,
		"fallback": "coolicons:grok-duotone-round",
	});
}

export default Component;
