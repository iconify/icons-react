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

.o3ch-ib-z {
  d: path("M10 13.2a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.wvq357b_b {
  stroke-opacity: 0.4;
  d: path("m10.268 12.2l-.818-.645a1 1 0 0 1-.371-.923l.801-5.77A1 1 0 0 1 10.87 4H12a1 1 0 0 1 1 1v6.468m.732.732l.968-.386a1 1 0 0 1 .984.14l4.596 3.579a1 1 0 0 1 .252 1.289l-.565.978a1 1 0 0 1-1.366.366L13 14.932m-1 .268l-.15 1.03a1 1 0 0 1-.613.784l-5.398 2.19a1 1 0 0 1-1.242-.426l-.564-.978a1 1 0 0 1 .366-1.366L10 13.2");
}
</style><g class="nrj6p8qat"><path class="wvq357b_b"/><path class="o3ch-ib-z"/></g>`,
		"fallback": "coolicons:propeller-duocolor",
	});
}

export default Component;
