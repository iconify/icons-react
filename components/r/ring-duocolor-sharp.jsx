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

.vn82fk1sf {
  stroke-opacity: 0.4;
  d: path("M9 3h6l2 2l-5 4l-5-4z");
}

.xsd4depsm {
  d: path("M6 15a6 6 0 1 0 12 0a6 6 0 0 0-12 0");
}
</style><g class="nrj6p8qat"><path class="vn82fk1sf"/><path class="xsd4depsm"/></g>`,
		"fallback": "coolicons:ring-duocolor-sharp",
	});
}

export default Component;
