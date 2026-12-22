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
		"content": `<style>.dsqq0xy2e {
  d: path("M7 5v15h10V5M3 3v4m18-4v4M3 5h18");
}

.i4ipbtb6x {
  stroke-opacity: 0.4;
  d: path("M7 12h10M7 16h10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i4ipbtb6x"/><path class="dsqq0xy2e"/></g>`,
		"fallback": "coolicons:towel-duocolor-sharp",
	});
}

export default Component;
