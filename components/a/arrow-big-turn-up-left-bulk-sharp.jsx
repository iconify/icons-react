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

.gnc59ya1b {
  d: path("M13 15h-1v4a1.002 1.002 0 0 1-1.707.707l-8-8a1 1 0 0 1 0-1.414l8-8A1 1 0 0 1 12 3v4h1c4.925.002 6.952 4.236 8 8.347c.463 1.815.76 3.671.992 5.529a.999.999 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082m6.345 2.058q-.129-.61-.283-1.217c-.536-2.104-1.48-4.845-3.391-6.098C14.878 9.224 13.941 9 13 9h-2a1 1 0 0 1-1-1V5.414L4.414 11L10 16.586V14a1 1 0 0 1 1-1h2c2.546.001 4.792 2.199 6.345 4.058");
}

.y-9addbua {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 15h-1v4a1.002 1.002 0 0 1-1.707.707l-8-8a1 1 0 0 1 0-1.414l8-8A1 1 0 0 1 12 3v4h1c4.925.002 6.952 4.236 8 8.347c.463 1.815.76 3.671.992 5.529a.999.999 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082");
}
</style><g class="cuyn6tgcc"><path class="y-9addbua"/><path class="gnc59ya1b"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-left-bulk-sharp",
	});
}

export default Component;
