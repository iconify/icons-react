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
		"content": `<style>.juylqzbko {
  stroke-opacity: 0.4;
  d: path("M21 15v3h-7m3-3l-3 3l3 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ris1n3wxe {
  d: path("M10 19H3V5h18v6M3 9h18M7 15h4");
}
</style><g class="nrj6p8qat"><path class="juylqzbko"/><path class="ris1n3wxe"/></g>`,
		"fallback": "coolicons:credit-card-return-corner-duocolor-sharp",
	});
}

export default Component;
