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
		"content": `<style>.fi8tlhbus {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 10C2 8.8954 2.8954 8 4 8L20 8C21.1046 8 22 8.8954 22 10C22 11.1046 21.1046 12 20 12L4 12C2.8954 12 2 11.1046 2 10Z");
  stroke: none;
}

.mgv5habor {
  stroke-opacity: 0.4;
  d: path("M3 4L21 4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o-cdd6cko {
  fill: currentColor;
  d: path("M2 18C2 16.3431 3.3431 15 5 15L19 15C20.6569 15 22 16.3431 22 18C22 19.6569 20.6569 21 19 21L5 21C3.3431 21 2 19.6569 2 18Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="mgv5habor"/><path class="fi8tlhbus"/><path class="o-cdd6cko"/></g>`,
		"fallback": "keyline-icons:line-weight-two-tone",
	});
}

export default Component;
