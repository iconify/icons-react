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
		"content": `<style>.j44jvccuo {
  d: path("M7 7h2.868a2 2 0 0 1 1.715.971l1.834 3.058a2 2 0 0 0 1.715.971h.632a2 2 0 0 1 1.789 1.106L21 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nt-syvbnj {
  stroke-opacity: 0.4;
  d: path("M3 4v14a2 2 0 0 0 2 2h16");
}
</style><g class="nrj6p8qat"><path class="nt-syvbnj"/><path class="j44jvccuo"/></g>`,
		"fallback": "coolicons:chart-burndown-duocolor",
	});
}

export default Component;
