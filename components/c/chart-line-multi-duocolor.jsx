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
		"content": `<style>.a4huq2bqu {
  d: path("m7 10l2.773-2.773a2 2 0 0 1 2.615-.186l1.224.918a2 2 0 0 0 2.615-.186L21 3M3 4v14a2 2 0 0 0 2 2h16");
}

.cq9k3ib9s {
  stroke-opacity: 0.4;
  d: path("m7 16l3.011-2.258a2 2 0 0 1 2.095-.19l1.724.863a2 2 0 0 0 2.175-.252L21 10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cq9k3ib9s"/><path class="a4huq2bqu"/></g>`,
		"fallback": "coolicons:chart-line-multi-duocolor",
	});
}

export default Component;
