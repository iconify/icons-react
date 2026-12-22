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

.x09dndosz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5M3 16l3-3a2.83 2.83 0 0 1 4 0l1.786 1.786M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m4 8l4 4m0-4l-4 4");
}

.ziqwp2wja {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v5.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="ziqwp2wja"/><path class="x09dndosz"/></g>`,
		"fallback": "coolicons:image-close-corner-duotone-round",
	});
}

export default Component;
