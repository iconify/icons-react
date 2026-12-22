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
		"content": `<style>.i3d6k2yrw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm8.413-8a4 4 0 0 1 3.43-.922l2.941.588a4 4 0 0 1 3.138 4.707l-.98 4.903A4 4 0 0 1 18 15.966");
}
</style><path class="i3d6k2yrw"/>`,
		"fallback": "coolicons:cards-round",
	});
}

export default Component;
