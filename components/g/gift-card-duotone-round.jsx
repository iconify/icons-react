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

.kfcb8ib_p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm9 3c-.5-1.5-1.5-3-3-3a2 2 0 1 0 0 4c1.5 0 2.5-.5 3-1m0 0c.5-1.5 1.5-3 3-3a2 2 0 1 1 0 4c-1.5 0-2.5-.5-3-1m-3 3l3-3l3 3");
}

.uylpki5kw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 5h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4");
}
</style><g class="ft5dv1b6b"><path class="uylpki5kw"/><path class="kfcb8ib_p"/></g>`,
		"fallback": "coolicons:gift-card-duotone-round",
	});
}

export default Component;
