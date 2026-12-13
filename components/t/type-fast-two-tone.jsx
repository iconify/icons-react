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
		"content": `<style>.f3ayppajd {
  d: path("M9 6L9 5C9 3.8954 9.8954 3 11 3L19 3C20.1046 3 21 3.8954 21 5L21 6M15 3L15 21M12 21L18 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.odhy-tb2a {
  stroke-opacity: 0.4;
  d: path("M3 11L11 11M6 16L11 16");
}
</style><g class="nrj6p8qat"><path class="f3ayppajd"/><path class="odhy-tb2a"/></g>`,
		"fallback": "keyline-icons:type-fast-two-tone",
	});
}

export default Component;
