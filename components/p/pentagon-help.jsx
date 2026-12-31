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
		"content": `<style>.qtw5c-b3j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H7.528a2 2 0 0 1-1.93-1.474l-2.247-8.24a2 2 0 0 1 .701-2.105l6.72-5.226a2 2 0 0 1 2.456 0l6.72 5.226a2 2 0 0 1 .701 2.105l-2.247 8.24A2 2 0 0 1 16.472 21zm-2-9a2 2 0 1 1 2 2m0 3h.01");
}
</style><path class="qtw5c-b3j"/>`,
		"fallback": "coolicons:pentagon-help",
	});
}

export default Component;
