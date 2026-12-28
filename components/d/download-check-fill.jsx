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
		"content": `<style>.qpjtvacum {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3L12 14M8 10L12 14L16 10M4 18L4 19C4 20.1046 4.8954 21 6 21L10 21M14 19L16 21L20 17");
}
</style><path class="qpjtvacum"/>`,
		"fallback": "keyline-icons:download-check-fill",
	});
}

export default Component;
