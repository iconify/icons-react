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
		"content": `<style>.d1gns_bfs {
  d: path("M12 7h7a2 2 0 0 1 2 2v1.697a1 1 0 0 1-.168.555l-3.535 5.303a1 1 0 0 1-.832.445h-8.93a1 1 0 0 1-.832-.445l-3.535-5.303A1 1 0 0 1 3 10.697V9a2 2 0 0 1 2-2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zzutjwbbr {
  stroke-opacity: 0.4;
  d: path("M8 11h8");
}
</style><g class="nrj6p8qat"><path class="zzutjwbbr"/><path class="d1gns_bfs"/></g>`,
		"fallback": "coolicons:hdmi-duocolor",
	});
}

export default Component;
