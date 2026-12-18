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
		"content": `<style>.aczjk4bvu {
  d: path("M4 6L20 6C21.1046 6 22 6.8954 22 8L22 14C22 15.1046 21.1046 16 20 16L4 16C2.8954 16 2 15.1046 2 14L2 8C2 6.8954 2.8954 6 4 6ZM6 16V18M18 16V18M6 11H11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nvdd_acxm {
  fill: currentColor;
  d: path("M17 10C17.5523 10 18 10.4477 18 11C18 11.5523 17.5523 12 17 12C16.4477 12 16 11.5523 16 11C16 10.4477 16.4477 10 17 10Z");
  stroke: none;
}

.u9s3szbft {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 5L20 5C21.6569 5 23 6.3431 23 8L23 14C23 15.6569 21.6569 17 20 17L4 17C2.3431 17 1 15.6569 1 14L1 8C1 6.3431 2.3431 5 4 5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="u9s3szbft"/><path class="aczjk4bvu"/><path class="nvdd_acxm"/></g>`,
		"fallback": "keyline-icons:set-top-box-two-tone",
	});
}

export default Component;
