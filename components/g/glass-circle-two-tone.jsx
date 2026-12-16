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
		"content": `<style>.e9n9_x3re {
  d: path("M16 7.1515L16 5C16 3.3431 14.6569 2 13 2L5 2C3.3431 2 2 3.3431 2 5L2 13C2 14.6569 3.3431 16 5 16L7.1515 16M22 14.5C22 18.6421 18.6421 22 14.5 22C10.3579 22 7 18.6421 7 14.5C7 10.3579 10.3579 7 14.5 7C18.6421 7 22 10.3579 22 14.5ZM16 11.3377L16 13C16 14.6569 14.6569 16 13 16L11.3377 16");
}

.jgy3lkbyr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M23 14.5C23 19.1944 19.1944 23 14.5 23C9.8056 23 6 19.1944 6 14.5C6 9.8056 9.8056 6 14.5 6C19.1944 6 23 9.8056 23 14.5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="jgy3lkbyr"/><path class="e9n9_x3re"/></g>`,
		"fallback": "keyline-icons:glass-circle-two-tone",
	});
}

export default Component;
