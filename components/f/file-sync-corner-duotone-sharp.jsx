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
		"content": `<style>.c-mazkbib {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6m2-18l6 6m-6-6v6h6m2 11a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}

.ft5dv1b6b {
  fill: none;
}

.wo67tab2p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6h-1.8l-.274.616l-.116.262a1.5 1.5 0 0 1-.928.812l-.006.002a7.6 7.6 0 0 0-1.12.422v.001a8 8 0 0 0-1.005.571l-.104.071l-.01.007a7.5 7.5 0 0 0-1.906 1.92l-.012.018l-.033.049A4 4 0 0 0 11 16v5H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="wo67tab2p"/><path class="c-mazkbib"/></g>`,
		"fallback": "coolicons:file-sync-corner-duotone-sharp",
	});
}

export default Component;
