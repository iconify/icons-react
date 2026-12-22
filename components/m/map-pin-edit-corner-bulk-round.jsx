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

.hl4h_3b3e {
  d: path("M7.236 7.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.o6jfhfbgm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.875 11.875l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1.555.832c-2.839-1.893-5.483-4.71-6.708-7.93c-.718-1.89-.993-4.028-.457-6.001A8 8 0 0 1 18 10.138a1 1 0 0 1-.75.951a2.94 2.94 0 0 0-1.373.785Z");
}
</style><g class="cuyn6tgcc"><path class="o6jfhfbgm"/><path class="hl4h_3b3e"/></g>`,
		"fallback": "coolicons:map-pin-edit-corner-bulk-round",
	});
}

export default Component;
