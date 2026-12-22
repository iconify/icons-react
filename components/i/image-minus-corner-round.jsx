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
		"content": `<style>.m7zmjtb4l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6M3 16l3-3a2.83 2.83 0 0 1 4 0l1.675 1.675M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 9h6");
}
</style><path class="m7zmjtb4l"/>`,
		"fallback": "coolicons:image-minus-corner-round",
	});
}

export default Component;
