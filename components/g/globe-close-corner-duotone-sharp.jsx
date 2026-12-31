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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.movpyjb8z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12h-3.981a4 4 0 0 0-2.856 1.18A3.94 3.94 0 0 0 12 16.019V20c-.002.336.039.674.121 1A9.002 9.002 0 0 1 5.636 5.636A9.001 9.001 0 0 1 21 12.121A4 4 0 0 0 20 12");
}

.nzm4_ccoh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12q0 0 0 0a9 9 0 0 0-9-9a9 9 0 0 0-.063 18M12 3c-2.21 0-4 4.03-4 9c0 4.923 1.756 8.923 3.937 8.999M12 3c2.21 0 4 4.03 4 9M3 12h18m-5 4l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="movpyjb8z"/><path class="nzm4_ccoh"/></g>`,
		"fallback": "coolicons:globe-close-corner-duotone-sharp",
	});
}

export default Component;
