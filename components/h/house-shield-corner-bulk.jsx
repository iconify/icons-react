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

.dsee5hwzl {
  d: path("M14 16a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17Z");
}

.vj6dxdb5g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.048 22H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908V11a1 1 0 0 1-1 1h-4a3.984 3.984 0 0 0-4 4v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22");
}
</style><g class="cuyn6tgcc"><path class="vj6dxdb5g"/><path class="dsee5hwzl"/></g>`,
		"fallback": "coolicons:house-shield-corner-bulk",
	});
}

export default Component;
