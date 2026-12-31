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
		"content": `<style>.dfobfqbqd {
  stroke-opacity: 0.4;
  d: path("m7 13l.64-6.398A4 4 0 0 1 11.62 3h.76a4 4 0 0 1 3.98 3.602L17 13");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zbod6qbvi {
  d: path("M5 15a2 2 0 0 1 2-2h10a2 2 0 1 1 0 4H7a2 2 0 0 1-2-2m2 2v4m10-4v4");
}
</style><g class="nrj6p8qat"><path class="dfobfqbqd"/><path class="zbod6qbvi"/></g>`,
		"fallback": "coolicons:chair-duocolor-round",
	});
}

export default Component;
