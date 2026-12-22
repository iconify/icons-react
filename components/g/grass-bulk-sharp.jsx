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

.d5wfgqbaf {
  d: path("M13.047 14.518c.044-1.514.124-3.034.338-4.534c.182-1.27.464-2.539.957-3.727c.458-1.101 1.107-2.12 1.951-2.964a.999.999 0 1 1 1.414 1.414c-.659.659-1.161 1.458-1.518 2.317c-.429 1.033-.666 2.139-.824 3.242c-.204 1.426-.277 2.871-.319 4.309C14.995 16.383 15 18.192 15 20a1 1 0 0 1-2 0c0-1.827-.005-3.655.047-5.482m-4.892-3.275c-.272-1.089-.638-2.161-1.153-3.16a9.6 9.6 0 0 0-1.709-2.376a1 1 0 1 1 1.414-1.414c2.806 2.807 3.727 6.918 4.086 10.739c.154 1.651.207 3.31.207 4.968a1 1 0 0 1-2 0q0-5.378-.845-8.757m9.629 1.874c.468-1.753 1.207-3.521 2.509-4.824a.999.999 0 1 1 1.414 1.414c-1.04 1.041-1.618 2.53-1.991 3.926C19.165 15.702 19 17.865 19 20a1 1 0 0 1-2 0c0-2.309.187-4.645.784-6.883m-15.491-1.41a.999.999 0 1 1 1.414-1.414C6.262 12.85 6.999 16.506 7 20a1 1 0 0 1-2 0c-.001-2.93-.553-6.136-2.707-8.293");
}

.jgaq5tbdx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 19h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="jgaq5tbdx"/><path class="d5wfgqbaf"/></g>`,
		"fallback": "coolicons:grass-bulk-sharp",
	});
}

export default Component;
