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

.g8wb7xmen {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.25 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8m-4 0V9m-3 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m5 15a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.o9vfqbktl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m1 5.744a8.01 8.01 0 0 0-2.75 8.268V21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8Z");
}
</style><g class="ft5dv1b6b"><path class="o9vfqbktl"/><path class="g8wb7xmen"/></g>`,
		"fallback": "coolicons:agent-clock-corner-duotone",
	});
}

export default Component;
