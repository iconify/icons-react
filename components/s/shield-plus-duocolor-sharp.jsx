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
		"content": `<style>.cgrx4y7tp {
  d: path("M12 3q4 3 8 3v4c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V6q4 0 8-3");
}

.e54x5p4fq {
  stroke-opacity: 0.4;
  d: path("M9 12h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="e54x5p4fq"/><path class="cgrx4y7tp"/></g>`,
		"fallback": "coolicons:shield-plus-duocolor-sharp",
	});
}

export default Component;
