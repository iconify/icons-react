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
		"content": `<style>.j0un36cit {
  d: path("M4.5 8L4.5 16M12 3.5L22 3.5M12 7.5L18 7.5M12 16.5L22 16.5M12 20.5L18 20.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rllm33zbk {
  fill: currentColor;
  d: path("M8 5.5C8 7.433 6.433 9 4.5 9C2.567 9 1 7.433 1 5.5C1 3.567 2.567 2 4.5 2C6.433 2 8 3.567 8 5.5ZM8 18.5C8 20.433 6.433 22 4.5 22C2.567 22 1 20.433 1 18.5C1 16.567 2.567 15 4.5 15C6.433 15 8 16.567 8 18.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="rllm33zbk"/><path class="j0un36cit"/></g>`,
		"fallback": "keyline-icons:list-timeline-fill",
	});
}

export default Component;
