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

.gw1hk32oz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l2-4A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553l2 4c.07.139.106.292.106.447v3a1 1 0 0 1-1 1h-3a3 3 0 0 0-2.125.875l-3 3A3 3 0 0 0 11 17.988v.03a2.9 2.9 0 0 0 .396 1.483A1 1 0 0 1 10.529 21H4a1 1 0 0 1-1-1V8c0-.155.036-.308.106-.447");
}

.w7fvv7bhh {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m18 11a1 1 0 0 1-1 1h-4.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414L16.414 17H20v-2a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="gw1hk32oz"/><path class="w7fvv7bhh"/></g>`,
		"fallback": "coolicons:package-return-corner-bulk-sharp",
	});
}

export default Component;
