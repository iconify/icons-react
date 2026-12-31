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
		"content": `<style>.cc2zb3ouu {
  d: path("M3 3h.01M7 3h.01M12 3h.01M17 3h.01M3 7h.01M3 12h.01M3 17h.01M3 21h.01M7 21h.01M12 21h.01M17 21h.01M12 7h.01M7 12h.01M12 12h.01M17 12h.01M12 17h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o076_xo5f {
  stroke-opacity: 0.4;
  d: path("M21 3v18");
}
</style><g class="nrj6p8qat"><path class="o076_xo5f"/><path class="cc2zb3ouu"/></g>`,
		"fallback": "coolicons:border-right-duocolor-round",
	});
}

export default Component;
