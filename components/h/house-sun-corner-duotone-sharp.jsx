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
		"content": `<style>.c3ng-stqh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.754 21H4V10l8-7l4.861 4.253M15.5 16.5a1 1 0 1 0 2 0a1 1 0 0 0-2 0m5 0h.5m-1.672 2.828l.354.354M16.5 20.5v.5m-2.828-1.672l-.354.354M12.5 16.5H12m1.672-2.828l-.354-.354M16.5 12.5V12m2.828 1.672l.354-.354");
}

.ft5dv1b6b {
  fill: none;
}

.z4f2jgbin {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.208 8a8.507 8.507 0 0 0-7.454 12.018V21H4V10l8-7l4.861 4.253Z");
}
</style><g class="ft5dv1b6b"><path class="z4f2jgbin"/><path class="c3ng-stqh"/></g>`,
		"fallback": "coolicons:house-sun-corner-duotone-sharp",
	});
}

export default Component;
