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

.xzxgb3e2g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 6V5c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a1.36 1.36 0 0 1-1.186.382C12.572 18.928 12 17.898 12 17v-1a.997.997 0 0 0-1-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529c.381-1.494.875-2.981 1.626-4.333C6.018 8.51 8.071 7.001 11 7a.997.997 0 0 0 1-1");
}

.y2i8fbc1r {
  d: path("M12 6V5c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a1.36 1.36 0 0 1-1.186.382C12.572 18.928 12 17.898 12 17v-1a.997.997 0 0 0-1-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529c.381-1.494.875-2.981 1.626-4.333C6.018 8.51 8.071 7.001 11 7a.997.997 0 0 0 1-1M4.655 17.058C6.208 15.199 8.455 13.001 11 13a3 3 0 0 1 3 3v.586l5.293-5.293a.414.414 0 0 0 0-.586L14 5.414V6c0 .797-.314 1.558-.879 2.121A3 3 0 0 1 11 9c-.941 0-1.878.224-2.671.743c-1.911 1.253-2.855 3.994-3.391 6.098q-.154.606-.283 1.217");
}
</style><g class="cuyn6tgcc"><path class="xzxgb3e2g"/><path class="y2i8fbc1r"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-bulk-round",
	});
}

export default Component;
