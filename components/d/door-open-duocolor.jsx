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
		"content": `<style>.eas1ufxun {
  d: path("M14 21H6V6.562a2 2 0 0 1 1.515-1.94l5.515-1.38A.78.78 0 0 1 14 4zM3 21h11m4 0h3M14 5h2a2 2 0 0 1 2 2v14");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z_ao2-ups {
  stroke-opacity: 0.4;
  d: path("M10 12h.01");
}
</style><g class="nrj6p8qat"><path class="z_ao2-ups"/><path class="eas1ufxun"/></g>`,
		"fallback": "coolicons:door-open-duocolor",
	});
}

export default Component;
