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
		"content": `<style>.abmjrmbew {
  d: path("M8 12a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01");
}

.nrg4o2b5a {
  stroke-opacity: 0.4;
  d: path("M8 12c0-5 3-9 7-9c2 0 3.7.8 5 2m-4 7c0 5-3 9-7 9c-2 0-3.7-.8-5-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nrg4o2b5a"/><path class="abmjrmbew"/></g>`,
		"fallback": "coolicons:hurricane-duocolor-sharp",
	});
}

export default Component;
