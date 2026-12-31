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
		"content": `<style>.z4rglsb9x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q4 3 8 3v4c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V6q4 0 8-3m-3 8.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0m4.268 1.768L15 15");
}
</style><path class="z4rglsb9x"/>`,
		"fallback": "coolicons:shield-search-sharp",
	});
}

export default Component;
