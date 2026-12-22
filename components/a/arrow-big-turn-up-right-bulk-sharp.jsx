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

.nb-z0ibnt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 7h1V3a1.002 1.002 0 0 1 1.707-.707l8 8a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 12 19v-4h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7");
}

.oprpbaclj {
  d: path("M11 7h1V3a1.002 1.002 0 0 1 1.707-.707l8 8a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 12 19v-4h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7M4.655 17.058C6.208 15.199 8.455 13.001 11 13h2a1 1 0 0 1 1 1v2.586L19.586 11L14 5.414V8a1 1 0 0 1-1 1h-2c-.941 0-1.878.224-2.671.743c-1.911 1.253-2.855 3.994-3.391 6.098q-.154.606-.283 1.217");
}
</style><g class="cuyn6tgcc"><path class="nb-z0ibnt"/><path class="oprpbaclj"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-bulk-sharp",
	});
}

export default Component;
