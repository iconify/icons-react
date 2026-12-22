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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ruwhcaccv {
  d: path("M15 22a4 4 0 0 1 0-8a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2m3-8a4 4 0 0 1 0 8a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2M2 21a6.98 6.98 0 0 1 1.724-4.601a6.98 6.98 0 0 1 4.264-2.327a1.001 1.001 0 0 1 .288 1.98a5 5 0 0 0-3.045 1.662A4.98 4.98 0 0 0 4 21a1 1 0 0 1-2 0m13-4h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2");
}

.za6p4pqmf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m4.669 15H3a1 1 0 0 1-1-1a6.97 6.97 0 0 1 1.913-4.81a7 7 0 0 1 4.693-2.188a1 1 0 0 1 .964 1.423a6 6 0 0 0-.575 2.578a5.94 5.94 0 0 0 .578 2.569A1 1 0 0 1 8.669 22");
}
</style><g class="cuyn6tgcc"><path class="za6p4pqmf"/><path class="ruwhcaccv"/></g>`,
		"fallback": "coolicons:user-link-corner-bulk-round",
	});
}

export default Component;
