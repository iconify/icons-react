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
		"content": `<style>.hw4a_v2yp {
  d: path("M12 12L22 12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zmvxlfbiq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.4142 15.4142L8.4142 17.4142C7.6332 18.1952 6.3668 18.1952 5.5858 17.4142L1.5858 13.4142C0.8048 12.6332 0.8048 11.3668 1.5858 10.5858L5.5858 6.5858C6.3668 5.8048 7.6332 5.8048 8.4142 6.5858L12.4142 10.5858C13.1952 11.3668 13.1952 12.6332 12.4142 13.4142Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="zmvxlfbiq"/><path class="hw4a_v2yp"/></g>`,
		"fallback": "keyline-icons:line-diamond-left-horizontal-duotone",
	});
}

export default Component;
