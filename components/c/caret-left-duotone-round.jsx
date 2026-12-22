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

.gonm3gmux {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 12V9a.414.414 0 0 0-.707-.293l-2.586 2.586a1 1 0 0 0 0 1.414l2.586 2.586c.26.26.707.076.707-.293z");
}

.ran79hbjz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 12v3a.414.414 0 0 1-.707.293l-2.586-2.586a1 1 0 0 1 0-1.414l2.586-2.586A.415.415 0 0 1 14 9Z");
}
</style><g class="ft5dv1b6b"><path class="ran79hbjz"/><path class="gonm3gmux"/></g>`,
		"fallback": "coolicons:caret-left-duotone-round",
	});
}

export default Component;
