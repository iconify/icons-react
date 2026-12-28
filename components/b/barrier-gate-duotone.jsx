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
		"content": `<style>.bc3uxsjcj {
  d: path("M2 21L8 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o0077yipe {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 7L20.5 7C21.8807 7 23 8.1193 23 9.5L23 11.5C23 12.8807 21.8807 14 20.5 14L7 14Z");
  stroke: none;
}

.yt2hv1bmy {
  fill: currentColor;
  d: path("M2 21L2 5C2 3.3431 3.3431 2 5 2C6.6569 2 8 3.3431 8 5L8 21ZM12.532 7L14.768 7L11.268 14L9.032 14ZM17.532 7L19.768 7L16.268 14L14.032 14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="o0077yipe"/><path class="yt2hv1bmy"/><path class="bc3uxsjcj"/></g>`,
		"fallback": "keyline-icons:barrier-gate-duotone",
	});
}

export default Component;
