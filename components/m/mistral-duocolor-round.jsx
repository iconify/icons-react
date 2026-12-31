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
		"content": `<style>.lo788-bgb {
  d: path("M5.9 12h12.2M5.9 15h1m4.6 0h1m4.6 0h1m-15 3h6.6m4.6 0h6.6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qposynbtk {
  stroke-opacity: 0.4;
  d: path("M5.9 6h1m10.2 0h1M5.9 9h3.8m4.6 0h3.8");
}
</style><g class="nrj6p8qat"><path class="qposynbtk"/><path class="lo788-bgb"/></g>`,
		"fallback": "coolicons:mistral-duocolor-round",
	});
}

export default Component;
