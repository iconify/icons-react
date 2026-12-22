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

.h__0-4zaf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v6.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V20H3V4h7Z");
}

.n00st060g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H3V4h7l2 2h9v6m-5 4l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="h__0-4zaf"/><path class="n00st060g"/></g>`,
		"fallback": "coolicons:folder-close-corner-duotone-sharp",
	});
}

export default Component;
