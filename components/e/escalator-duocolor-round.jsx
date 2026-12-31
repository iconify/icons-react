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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o9sog1byl {
  d: path("m12 13l4.414-4.414A2 2 0 0 1 17.828 8H19a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1h-.172a2 2 0 0 0-1.414.586l-7.828 7.828A2 2 0 0 1 9.172 21H5a2 2 0 1 1 0-4h2.172a2 2 0 0 0 1.414-.586z");
}

.t9r1d88-d {
  stroke-opacity: 0.4;
  d: path("M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5v3");
}
</style><g class="nrj6p8qat"><path class="t9r1d88-d"/><path class="o9sog1byl"/></g>`,
		"fallback": "coolicons:escalator-duocolor-round",
	});
}

export default Component;
