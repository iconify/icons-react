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
		"content": `<style>.ci-7387ou {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 2.99 1.343M8 9V7a4 4 0 0 1 8 0v2m2 6v3m0 3h.01");
}

.fiuqwnvsg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.99 10.343l-.742.657H18a4.003 4.003 0 0 0-4 4v6H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a3.97 3.97 0 0 1 2.99 1.343");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="fiuqwnvsg"/><path class="ci-7387ou"/></g>`,
		"fallback": "coolicons:lock-warning-corner-duotone-round",
	});
}

export default Component;
