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
		"content": `<style>.eulanobyr {
  d: path("M8 8v1a4 4 0 1 0 8 0V8M4 21c0-2.21 3.582-4 8-4s8 1.79 8 4");
}

.kwqek_b6f {
  stroke-opacity: 0.4;
  d: path("m20 6l-7.649 2.868a1 1 0 0 1-.702 0L4 6l7.649-2.868a1 1 0 0 1 .702 0zm0 0v5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="kwqek_b6f"/><path class="eulanobyr"/></g>`,
		"fallback": "coolicons:user-graduate-duocolor",
	});
}

export default Component;
