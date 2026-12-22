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

.dmdqngb1k {
  d: path("M17.237 6.005A5 5 0 0 1 22 11v1a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 18.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 22 16v1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22h-6a5 5 0 0 1-4.995-4.763a3.237 3.237 0 1 1 0-6.474a5 5 0 0 1 4.758-4.758a3.237 3.237 0 1 1 6.474 0M12 8h-1a3 3 0 0 0-3 3v1a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 4.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 8 16v1a3 3 0 0 0 3 3h6a3 3 0 0 0 2.991-2.763a3.238 3.238 0 0 1 0-6.474A3 3 0 0 0 17 8h-1a1 1 0 0 1-.894-1.447A1.237 1.237 0 0 0 14 4.764a1.232 1.232 0 0 0-1.106 1.789A1 1 0 0 1 12 8");
}

.rasdp-bla {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.237 6.005A5 5 0 0 1 22 11v1a1 1 0 0 1-1.447.894A1.237 1.237 0 0 0 18.764 14a1.232 1.232 0 0 0 1.789 1.106A1 1 0 0 1 22 16v1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22h-6a5 5 0 0 1-4.995-4.763a3.237 3.237 0 1 1 0-6.474a5 5 0 0 1 4.758-4.758a3.237 3.237 0 1 1 6.474 0");
}
</style><g class="cuyn6tgcc"><path class="rasdp-bla"/><path class="dmdqngb1k"/></g>`,
		"fallback": "coolicons:puzzle-bulk-round",
	});
}

export default Component;
