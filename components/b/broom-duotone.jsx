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

.n64pd353c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H5a.618.618 0 0 1-.553-.894l3.277-6.553A1 1 0 0 1 8.618 12h6.764a1 1 0 0 1 .894.553l3.277 6.553A.618.618 0 0 1 19 20zm-2 0v-3m4 3v-3M12 3v9");
}

.zhzhv37si {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 20H5a.62.62 0 0 1-.553-.894l3.277-6.553A1 1 0 0 1 8.618 12h6.764c.379 0 .725.214.894.553l3.277 6.553A.62.62 0 0 1 19 20");
}
</style><g class="ft5dv1b6b"><path class="zhzhv37si"/><path class="n64pd353c"/></g>`,
		"fallback": "coolicons:broom-duotone",
	});
}

export default Component;
