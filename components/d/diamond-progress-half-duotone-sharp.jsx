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
		"content": `<style>.ao297pcmy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 17l-5 5L2 12L12 2l10 10zM12 7l5 5l-5 5Z");
}

.ft5dv1b6b {
  fill: none;
}

.rhp6oyb5z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17 12l-5 5V7Z");
}
</style><g class="ft5dv1b6b"><path class="rhp6oyb5z"/><path class="ao297pcmy"/></g>`,
		"fallback": "coolicons:diamond-progress-half-duotone-sharp",
	});
}

export default Component;
