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
		"content": `<style>.g6odxsb0z {
  stroke-opacity: 0.4;
  d: path("M9 8h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oomfx9bpg {
  d: path("M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16");
}
</style><g class="nrj6p8qat"><path class="g6odxsb0z"/><path class="oomfx9bpg"/></g>`,
		"fallback": "coolicons:building-5-duocolor",
	});
}

export default Component;
