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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oofm5gbdx {
  stroke-opacity: 0.4;
  d: path("M16 3a4 4 0 1 1-8 0");
}

.x2qqa3bzi {
  d: path("m8 3l-.865 4.327a2 2 0 0 0 .172 1.287L9 12l-4.029 7.252A1.177 1.177 0 0 0 6 21h12c.897 0 1.464-.964 1.029-1.748L15 12l1.693-3.386a2 2 0 0 0 .172-1.287L16 3m-7 9h6");
}
</style><g class="nrj6p8qat"><path class="oofm5gbdx"/><path class="x2qqa3bzi"/></g>`,
		"fallback": "coolicons:dress-duocolor",
	});
}

export default Component;
