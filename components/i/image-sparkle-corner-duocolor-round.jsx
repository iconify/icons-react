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
		"content": `<style>.amwa-x10o {
  stroke-opacity: 0.4;
  d: path("M18 15c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.jl_chl2mq {
  d: path("M11.537 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.537M3 16l3-3a2.83 2.83 0 0 1 4 0l2 2q.073.072.153.133M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="amwa-x10o"/><path class="jl_chl2mq"/></g>`,
		"fallback": "coolicons:image-sparkle-corner-duocolor-round",
	});
}

export default Component;
