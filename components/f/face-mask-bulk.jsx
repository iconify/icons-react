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

.j_h12q-cv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.712 18.373a3.57 3.57 0 0 1-5.424 0l-3.566-4.16A3 3 0 0 1 5.092 13H5a3.01 3.01 0 0 1-3-3V9a3.01 3.01 0 0 1 3-3h.367a3.04 3.04 0 0 1 1.684-1.405l4-1.333a3 3 0 0 1 1.898 0l4 1.333A3.04 3.04 0 0 1 18.633 6H19a3.01 3.01 0 0 1 3 3v1a3.01 3.01 0 0 1-3 3h-.092c-.115.447-.33.862-.63 1.213ZM4 9v1c0 .548.452.994 1 1V8a1.01 1.01 0 0 0-1 1m16 1V9a1.01 1.01 0 0 0-1-1v3a1.01 1.01 0 0 0 1-1");
}

.oney-qbda {
  d: path("M15 8a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Zm-1 4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="j_h12q-cv"/><path class="oney-qbda"/></g>`,
		"fallback": "coolicons:face-mask-bulk",
	});
}

export default Component;
