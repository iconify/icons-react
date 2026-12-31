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
		"content": `<style>.brw9hou-n {
  stroke-opacity: 0.4;
  d: path("M21 15v2a4 4 0 0 1-4 4h-4M3 22L22 3");
}

.jwkv2hbpr {
  d: path("M5 10a7 7 0 0 1 13.218-3.218M3 12a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm17.414-1.414c.362.362.586.862.586 1.414v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="brw9hou-n"/><path class="jwkv2hbpr"/></g>`,
		"fallback": "coolicons:headset-off-duocolor-round",
	});
}

export default Component;
