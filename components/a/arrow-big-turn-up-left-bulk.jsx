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

.dbj43uo5l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 15h-1v3c.001.203-.047.402-.14.582c-.371.712-1.242.835-1.932.549a2 2 0 0 1-.635-.424l-6-6a2.414 2.414 0 0 1 0-3.414l6-6c.182-.182.398-.326.635-.424c.69-.286 1.561-.163 1.932.549c.093.18.141.379.14.582v3h1c4.925.002 6.952 4.236 8 8.347c.463 1.815.76 3.671.992 5.529a.999.999 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082");
}

.vjsc5v9id {
  d: path("M13 15h-1v3c.001.203-.047.402-.14.582c-.371.712-1.242.835-1.932.549a2 2 0 0 1-.635-.424l-6-6a2.414 2.414 0 0 1 0-3.414l6-6c.182-.182.398-.326.635-.424c.69-.286 1.561-.163 1.932.549c.093.18.141.379.14.582v3h1c4.925.002 6.952 4.236 8 8.347c.463 1.815.76 3.671.992 5.529a.999.999 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082m6.345 2.058q-.129-.61-.283-1.217c-.536-2.104-1.48-4.845-3.391-6.098C14.878 9.224 13.941 9 13 9h-1a2 2 0 0 1-2-2V5.414l-5.293 5.293a.414.414 0 0 0 0 .586L10 16.586V15a2 2 0 0 1 2-2h1c2.546.001 4.792 2.199 6.345 4.058");
}
</style><g class="cuyn6tgcc"><path class="dbj43uo5l"/><path class="vjsc5v9id"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-left-bulk",
	});
}

export default Component;
