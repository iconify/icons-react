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

.mr7xvbbvy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 8v10a3 3 0 1 1-6 0c0-5 1-9 3-11c1-1 3-1 3 1m6 0c0-2 2-2 3-1c2 2 3 6 3 11a3 3 0 1 1-6 0Z");
}

.sdrztsbay {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 8v10a3 3 0 0 1-6 0c0-5 1-9 3-11c1-1 3-1 3 1m6 0v10a3 3 0 0 0 6 0c0-5-1-9-3-11c-1-1-3-1-3 1m-3-5v6a3 3 0 0 1-3 3m3-3a3 3 0 0 0 3 3");
}
</style><g class="ft5dv1b6b"><path class="mr7xvbbvy"/><path class="sdrztsbay"/></g>`,
		"fallback": "coolicons:lungs-duotone-sharp",
	});
}

export default Component;
