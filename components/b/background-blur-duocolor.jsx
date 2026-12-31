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
		"content": `<style>.d59be9sai {
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.ge81qobpt {
  stroke-opacity: 0.4;
  d: path("M6 10h.01M6 14h.01M10 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M10 18h.01M14 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M14 18h.01M18 10h.01M18 14h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ge81qobpt"/><path class="d59be9sai"/></g>`,
		"fallback": "coolicons:background-blur-duocolor",
	});
}

export default Component;
