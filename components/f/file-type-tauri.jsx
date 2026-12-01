import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bcn846bru {
  fill: var(--svg-color--ffc131, #ffc131);
  d: path("M23.8 20.73a10 10 0 0 1-3.53 1.44a7 7 0 0 0 .35-3.23a7.17 7.17 0 1 0-8.18-10.97A12 12 0 0 0 8.53 9.1a10.2 10.2 0 1 1 15.26 11.62M8.65 10.97l2.5.3a8 8 0 0 1 .32-1.42a10 10 0 0 0-2.82 1.12");
}

.izz5_r6ca {
  fill: var(--svg-color--24c8db, #24c8db);
  d: path("M8.2 11.26a10 10 0 0 1 3.56-1.45a7 7 0 0 0-.4 3.24a7.17 7.17 0 1 0 8.22 10.96a12 12 0 0 0 3.91-1.12A10.2 10.2 0 1 1 8.21 11.26M23.35 21");
}

.p8dkibcnw {
  fill: var(--svg-color--ffc131, #ffc131);
  d: path("M20.92 12.17a2.68 2.68 0 1 1-2.68-2.67h.02a2.67 2.67 0 0 1 2.66 2.67");
}

.xbfwmlpla {
  cx: 13.76px;
  cy: 19.82px;
  r: 2.67px;
  fill: var(--svg-color--24c8db, #24c8db);
}
</style><g transform="translate(0 .21)scale(.98666)"><path class="p8dkibcnw"/><circle class="xbfwmlpla"/><path class="bcn846bru"/><path class="izz5_r6ca"/></g>`,
		"fallback": "vscode-icons:file-type-tauri",
	});
}

export default Component;
