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
		"content": `<style>.samhh1dkx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3a9 9 0 0 1 9 9m-.98 4.086A9 9 0 1 1 7.913 3.98");
}
</style><path class="samhh1dkx"/>`,
		"fallback": "coolicons:spinner-ring-round",
	});
}

export default Component;
