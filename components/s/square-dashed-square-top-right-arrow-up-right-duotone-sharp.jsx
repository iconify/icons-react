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

.ftt_y9bqd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6V3h3m15 15v3h-3M12 3h9v9h-9ZM5 15h4v4m0-4l-6 6");
}

.r63m_7fdp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 3h9v9h-9Z");
}
</style><g class="ft5dv1b6b"><path class="r63m_7fdp"/><path class="ftt_y9bqd"/></g>`,
		"fallback": "coolicons:square-dashed-square-top-right-arrow-up-right-duotone-sharp",
	});
}

export default Component;
