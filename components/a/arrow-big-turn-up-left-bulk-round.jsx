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

.mzpl7yb1b {
  d: path("M12 16v1c0 .898-.572 1.928-1.521 2.089a1.34 1.34 0 0 1-1.186-.382l-6-6a2.414 2.414 0 0 1 0-3.414l6-6c.31-.311.752-.456 1.186-.382C11.428 3.072 12 4.102 12 5v1a.997.997 0 0 0 1 1c2.929.001 4.982 1.51 6.374 4.014c.751 1.352 1.245 2.839 1.626 4.333c.463 1.815.76 3.671.992 5.529a1 1 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082a.997.997 0 0 0-1 1m7.345 1.058q-.129-.61-.283-1.217c-.536-2.104-1.48-4.845-3.391-6.098C14.878 9.224 13.941 9 13 9a2.997 2.997 0 0 1-3-3v-.586l-5.293 5.293a.414.414 0 0 0 0 .586L10 16.586V16a3 3 0 0 1 3-3c2.546.001 4.792 2.199 6.345 4.058");
}

.vhm11zbel {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 16v1c0 .898-.572 1.928-1.521 2.089a1.34 1.34 0 0 1-1.186-.382l-6-6a2.414 2.414 0 0 1 0-3.414l6-6c.31-.311.752-.456 1.186-.382C11.428 3.072 12 4.102 12 5v1a.997.997 0 0 0 1 1c2.929.001 4.982 1.51 6.374 4.014c.751 1.352 1.245 2.839 1.626 4.333c.463 1.815.76 3.671.992 5.529a1 1 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082a.997.997 0 0 0-1 1");
}
</style><g class="cuyn6tgcc"><path class="vhm11zbel"/><path class="mzpl7yb1b"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-left-bulk-round",
	});
}

export default Component;
