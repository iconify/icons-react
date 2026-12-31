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
		"content": `<style>.b9pf6_mch {
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414m4.33 5.67a5.04 5.04 0 0 1 1.347 2.38a1 1 0 0 1-1.94.486a3.06 3.06 0 0 0-.822-1.451a3.06 3.06 0 0 0-1.451-.822a1 1 0 0 1 .486-1.94a5.04 5.04 0 0 1 2.38 1.347M21 22H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.l37rvc06a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 17v-2a9 9 0 0 1 9-9a9 9 0 0 1 9 9v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="l37rvc06a"/><path class="b9pf6_mch"/></g>`,
		"fallback": "coolicons:cloche-bulk-round",
	});
}

export default Component;
