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
		"content": `<style>.hdn5fg44c {
  d: path("M21 12v4.737a3 3 0 0 1-2.176 2.885l-4.555 1.301a2 2 0 0 1-.55.077H10.28a2 2 0 0 1-.55-.077l-4.554-1.301A3 3 0 0 1 3 16.737V7.263a3 3 0 0 1 2.176-2.885L9.73 3.077A2 2 0 0 1 10.28 3h3.439a2 2 0 0 1 .55.077l4.554 1.301A3 3 0 0 1 21 7.263zM6 7h.01");
}

.now253bdc {
  stroke-opacity: 0.4;
  d: path("M12 3v18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="now253bdc"/><path class="hdn5fg44c"/></g>`,
		"fallback": "coolicons:mobile-foldable-duocolor-round",
	});
}

export default Component;
