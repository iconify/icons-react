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
		"content": `<style>.dax2p4b0u {
  stroke-opacity: 0.4;
  d: path("m15 18l2 2l4-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s1zfs2b-z {
  d: path("M9 5H5v16h6.536M19 12.128V5h-4M9 5V3h6v2M9 5v2h6V5");
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="s1zfs2b-z"/></g>`,
		"fallback": "coolicons:clipboard-check-corner-duocolor-sharp",
	});
}

export default Component;
