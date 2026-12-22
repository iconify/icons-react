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
		"content": `<style>.fybvef-kb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H3V3h18v9M3 16l5-5l3.786 3.786M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m4 8l4 4m0-4l-4 4");
}
</style><path class="fybvef-kb"/>`,
		"fallback": "coolicons:image-close-corner-sharp",
	});
}

export default Component;
