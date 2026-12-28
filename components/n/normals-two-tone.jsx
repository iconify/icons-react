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

.q685gybdy {
  d: path("M5 12L5 2M2 5L5 2L8 5M12 19L22 19M19 16L22 19L19 22M9.9497 14.0503L18 6M13.7574 6L18 6L18 10.2426");
}

.t8297ub9k {
  stroke-opacity: 0.4;
  d: path("M2 12.6754C3.7509 11.8449 5.7677 11.7774 7.5702 12.4889C9.3727 13.2004 10.7996 14.6273 11.5111 16.4298C12.2226 18.2323 12.1551 20.2491 11.3246 22");
}
</style><g class="nrj6p8qat"><path class="t8297ub9k"/><path class="q685gybdy"/></g>`,
		"fallback": "keyline-icons:normals-two-tone",
	});
}

export default Component;
