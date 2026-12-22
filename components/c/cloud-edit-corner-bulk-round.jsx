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

.sm6rszupv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.51-1.382 1.37-2.642 2.568-3.516a6.2 6.2 0 0 1 4.178-1.188c.728.06 1.438.252 2.096.566c2.356 1.12 3.586 3.474 3.843 5.992A1 1 0 0 1 17.95 11a2.8 2.8 0 0 0-1.117.228a3 3 0 0 0-.958.647l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1Z");
}

.vddrqkb7g {
  d: path("M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="sm6rszupv"/><path class="vddrqkb7g"/></g>`,
		"fallback": "coolicons:cloud-edit-corner-bulk-round",
	});
}

export default Component;
