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

.kjya-r27n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-2 8a7.25 7.25 0 0 1 10 0Z");
}

.thh7oac3g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7a4 4 0 0 1 4-4m10 0a4 4 0 0 1 4 4m0 10a4 4 0 0 1-4 4M7 21a4 4 0 0 1-4-4m6-8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m-2 8a7.25 7.25 0 0 1 10 0");
}
</style><g class="ft5dv1b6b"><path class="kjya-r27n"/><path class="thh7oac3g"/></g>`,
		"fallback": "coolicons:scan-user-duotone-round",
	});
}

export default Component;
