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
		"content": `<style>.c7g-b9b-g {
  d: path("M6.141 13.193L8.693 20H13a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h2.557l-2.493-6.649a1 1 0 0 1 .168-.991l5-6a1 1 0 1 1 1.536 1.28Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.qpn_vcbwh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9.293 6.293l3-3a1 1 0 0 1 1.101-.212l7 3a1 1 0 0 1 .313 1.626l-7 7a.998.998 0 0 1-1.626-.313l-3-7a1 1 0 0 1 .212-1.101");
}
</style><g class="cuyn6tgcc"><path class="qpn_vcbwh"/><path class="c7g-b9b-g"/></g>`,
		"fallback": "coolicons:desk-lamp-bulk-sharp",
	});
}

export default Component;
