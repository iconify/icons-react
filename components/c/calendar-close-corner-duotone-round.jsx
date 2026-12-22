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

.p8su5hgqp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 9v3h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4");
}

.yoio5kb4d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3M4 9h16M8 3v2m8-2v2m0 11l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="p8su5hgqp"/><path class="yoio5kb4d"/></g>`,
		"fallback": "coolicons:calendar-close-corner-duotone-round",
	});
}

export default Component;
