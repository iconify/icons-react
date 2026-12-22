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
		"content": `<style>.oqkf8emty {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H3V3h18v10M3 16l5-5l3.675 3.675M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 9h6");
}
</style><path class="oqkf8emty"/>`,
		"fallback": "coolicons:image-minus-corner-sharp",
	});
}

export default Component;
