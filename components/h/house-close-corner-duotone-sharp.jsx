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

.i3znpgbbc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H4V10l8-7l8 7v2m-4 4l4 4m0-4l-4 4");
}

.vzrusvqin {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H4V10l8-7l8 7Z");
}
</style><g class="ft5dv1b6b"><path class="vzrusvqin"/><path class="i3znpgbbc"/></g>`,
		"fallback": "coolicons:house-close-corner-duotone-sharp",
	});
}

export default Component;
