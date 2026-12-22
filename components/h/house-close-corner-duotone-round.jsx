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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.xdyeai7lh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21zH8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5A4 4 0 0 1 20 11.815V12m-4 4l4 4m0-4l-4 4");
}

.ydkxnnm7r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 17v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5A4 4 0 0 1 20 11.815V12h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H8a4 4 0 0 1-4-4");
}
</style><g class="ft5dv1b6b"><path class="ydkxnnm7r"/><path class="xdyeai7lh"/></g>`,
		"fallback": "coolicons:house-close-corner-duotone-round",
	});
}

export default Component;
