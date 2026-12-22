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

.rxadjb6eq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H4V9h16v2.127M8 9V7a4 4 0 0 1 8 0v2m-1 9h6m-3-3v6");
}

.tcgcvejxj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.127h-.975a4.004 4.004 0 0 0-4.791 2.508a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H4V9h16Z");
}
</style><g class="ft5dv1b6b"><path class="tcgcvejxj"/><path class="rxadjb6eq"/></g>`,
		"fallback": "coolicons:lock-plus-corner-duotone-sharp",
	});
}

export default Component;
