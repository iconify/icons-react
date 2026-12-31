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
		"content": `<style>.cwip9dbrc {
  d: path("m17 6l3 4v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l3-4V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2zM7 6l3 4v11m0-11h10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p1u3j3b9i {
  stroke-opacity: 0.4;
  d: path("M15 13s-2 1.5-2 3a2 2 0 1 0 4 0c0-1.5-2-3-2-3");
}
</style><g class="nrj6p8qat"><path class="p1u3j3b9i"/><path class="cwip9dbrc"/></g>`,
		"fallback": "coolicons:milk-duocolor-round",
	});
}

export default Component;
