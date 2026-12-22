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
		"content": `<style>.h7-t2qbtf {
  stroke-opacity: 0.4;
  d: path("M15 18h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v20-62jpl {
  d: path("M11 19H3V5h18v6.535M3 9h18M7 15h4");
}
</style><g class="nrj6p8qat"><path class="h7-t2qbtf"/><path class="v20-62jpl"/></g>`,
		"fallback": "coolicons:credit-card-plus-corner-duocolor-sharp",
	});
}

export default Component;
