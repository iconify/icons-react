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
		"content": `<style>.em0ra147f {
  stroke-opacity: 0.4;
  d: path("M4 6C4 3.7909 5.7909 2 8 2L9.5 2M14 2L20 8M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M10 22L8 22C5.7909 22 4 20.2091 4 18M4 13.5L4 10.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oeos8rb6b {
  d: path("M17 16L17 22M14 19L17 22L20 19");
}
</style><g class="nrj6p8qat"><path class="em0ra147f"/><path class="oeos8rb6b"/></g>`,
		"fallback": "keyline-icons:file-dashed-arrow-down-two-tone",
	});
}

export default Component;
