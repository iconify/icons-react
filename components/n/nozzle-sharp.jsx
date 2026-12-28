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
		"content": `<style>.wd0rv9bwh {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 3L19 3L19 9L12 17L5 9ZM5 9L19 9M2 21L22 21");
}
</style><path class="wd0rv9bwh"/>`,
		"fallback": "keyline-icons:nozzle-sharp",
	});
}

export default Component;
