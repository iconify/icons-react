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

.oh49elb1a {
  stroke-opacity: 0.4;
  d: path("M9 13h6m-3-3v6");
}

.s262dpztv {
  d: path("M12 7c-2-4-9-4-9 2s9 11 9 11s9-5 9-11s-7-6-9-2");
}
</style><g class="nrj6p8qat"><path class="oh49elb1a"/><path class="s262dpztv"/></g>`,
		"fallback": "coolicons:heart-plus-duocolor-round",
	});
}

export default Component;
