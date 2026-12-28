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
		"content": `<style>.a870_gbek {
  d: path("M4 18L4 19C4 20.1046 4.8954 21 6 21L10 21M14 19L16 21L20 17");
}

.j0054urrf {
  stroke-opacity: 0.4;
  d: path("M12 3L12 14M8 10L12 14L16 10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="j0054urrf"/><path class="a870_gbek"/></g>`,
		"fallback": "keyline-icons:download-check-two-tone",
	});
}

export default Component;
