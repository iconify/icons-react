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
		"content": `<style>.bisc1xb-k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.17 17.464l-1.217 3.838a.998.998 0 0 1-1.508.53a20 20 0 0 1-2.482-1.956c-1.802-1.661-3.349-3.669-4.226-5.974A10.9 10.9 0 0 1 2 10a7.98 7.98 0 0 1 2.343-5.657a8.004 8.004 0 0 1 13.028 2.543c.614 1.452.742 2.951.537 4.497a1 1 0 0 1-.832.856a5.85 5.85 0 0 0-4.867 5.046a1 1 0 0 1-.039.179");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nmgn40xuy {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m12.321 10.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><g class="cuyn6tgcc"><path class="bisc1xb-k"/><path class="nmgn40xuy"/></g>`,
		"fallback": "coolicons:map-pin-search-corner-bulk-round",
	});
}

export default Component;
