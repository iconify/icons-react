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

.fwktaz4jz {
  d: path("M17.237 6H21a1 1 0 0 1 1 1v5a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 18.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 22 16v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3.763a3.238 3.238 0 0 1 0-6.474V7a1 1 0 0 1 1-1h3.763a3.238 3.238 0 0 1 6.474 0M12 8H8v4a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 4.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 8 16v4h12v-2.763a3.238 3.238 0 0 1 0-6.474V8h-4a1 1 0 0 1-.894-1.447A1.237 1.237 0 0 0 14 4.764a1.232 1.232 0 0 0-1.106 1.789A1 1 0 0 1 12 8");
}

.o1uqwck0v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.237 6H21a1 1 0 0 1 1 1v5a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 18.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 22 16v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3.763a3.238 3.238 0 0 1 0-6.474V7a1 1 0 0 1 1-1h3.763a3.238 3.238 0 0 1 6.474 0");
}
</style><g class="cuyn6tgcc"><path class="o1uqwck0v"/><path class="fwktaz4jz"/></g>`,
		"fallback": "coolicons:puzzle-bulk-sharp",
	});
}

export default Component;
