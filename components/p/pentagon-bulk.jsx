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
		"content": `<style>.bai2nwb9x {
  d: path("M7.528 22a3 3 0 0 1-2.895-2.211l-2.247-8.24a3 3 0 0 1 1.053-3.157l6.719-5.226a3 3 0 0 1 3.684 0l6.719 5.226a3 3 0 0 1 1.053 3.157l-2.247 8.24A3 3 0 0 1 16.472 22Zm8.944-2a1 1 0 0 0 .965-.737l2.247-8.24a1 1 0 0 0-.35-1.052l-6.72-5.227a1 1 0 0 0-1.228 0l-6.72 5.227a1 1 0 0 0-.35 1.052l2.247 8.24a1 1 0 0 0 .965.737Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.g15h05zst {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.472 22H7.528a3 3 0 0 1-2.895-2.211l-2.247-8.24a3 3 0 0 1 1.053-3.157l6.719-5.226a3 3 0 0 1 3.684 0l6.719 5.226a3 3 0 0 1 1.053 3.157l-2.247 8.24A3 3 0 0 1 16.472 22");
}
</style><g class="cuyn6tgcc"><path class="g15h05zst"/><path class="bai2nwb9x"/></g>`,
		"fallback": "coolicons:pentagon-bulk",
	});
}

export default Component;
