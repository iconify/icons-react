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
		"content": `<style>.nei5spblh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 5v11a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4V5M3 3v4m18-4v4M3 5h18M7 12h10M7 16h10");
}
</style><path class="nei5spblh"/>`,
		"fallback": "coolicons:towel-round",
	});
}

export default Component;
