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
		"content": `<style>.lc4o_869k {
  stroke-opacity: 0.4;
  d: path("M10.268 12.2L9 11.2L10 4h3v7.468m.732.732l1.5-.598l5.735 4.466l-1.5 2.598L13 14.932m-1 .268l-.232 1.598l-6.735 2.734l-1.5-2.598L10 13.2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o3ch-ib-z {
  d: path("M10 13.2a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="lc4o_869k"/><path class="o3ch-ib-z"/></g>`,
		"fallback": "coolicons:propeller-duocolor-sharp",
	});
}

export default Component;
