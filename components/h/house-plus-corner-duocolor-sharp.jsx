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

.ywfsvubii {
  d: path("M11.535 21H4V10l8-7l7.597 6.647");
}
</style><g class="nrj6p8qat"><path class="h7-t2qbtf"/><path class="ywfsvubii"/></g>`,
		"fallback": "coolicons:house-plus-corner-duocolor-sharp",
	});
}

export default Component;
