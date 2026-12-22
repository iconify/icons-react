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
		"content": `<style>.ncgkxmboo {
  d: path("m3 12l2-6c.5-1.5 1-2 2-2h10c1 0 1.5.5 2 2l2 6v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vlo08n_rv {
  stroke-opacity: 0.4;
  d: path("M3 12h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4");
}
</style><g class="nrj6p8qat"><path class="vlo08n_rv"/><path class="ncgkxmboo"/></g>`,
		"fallback": "coolicons:inbox-duocolor",
	});
}

export default Component;
