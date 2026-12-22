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
		"content": `<style>.c54fok-rc {
  d: path("M12 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z");
}

.fmcm67fxt {
  stroke-opacity: 0.4;
  d: path("m4 6l4 4c.64.64 1.36 1 2 1h4c.64 0 1.36-.36 2-1l4-4M8 15h.01M12 15h.01M16 15h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fmcm67fxt"/><path class="c54fok-rc"/></g>`,
		"fallback": "coolicons:mail-dots-duocolor",
	});
}

export default Component;
