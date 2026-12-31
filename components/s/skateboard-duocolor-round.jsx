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
		"content": `<style>.bp47o-ogp {
  stroke-opacity: 0.4;
  d: path("M6 14a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tdqw6pbet {
  d: path("m3 9l1.992 1.328a4 4 0 0 0 2.22.672h9.577a4 4 0 0 0 2.219-.672L21 9");
}
</style><g class="nrj6p8qat"><path class="bp47o-ogp"/><path class="tdqw6pbet"/></g>`,
		"fallback": "coolicons:skateboard-duocolor-round",
	});
}

export default Component;
