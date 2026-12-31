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
		"content": `<style>.ac26s7duv {
  stroke-opacity: 0.4;
  d: path("M3 11a9.01 9.01 0 0 1 4-7M3 4h4v4m14 5a9.01 9.01 0 0 1-4 7m4 0h-4v-4");
}

.fuipj3bfd {
  d: path("m14 14l-3.2 3.2a1.13 1.13 0 0 1-1.6 0l-2.4-2.4a1.13 1.13 0 0 1 0-1.6l6.4-6.4a1.13 1.13 0 0 1 1.6 0l2.4 2.4a1.13 1.13 0 0 1 0 1.6z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ac26s7duv"/><path class="fuipj3bfd"/></g>`,
		"fallback": "coolicons:rotate-device-duocolor",
	});
}

export default Component;
