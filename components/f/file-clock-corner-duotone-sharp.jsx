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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.ghc_bh4yc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6h-2.5l-.408.776a1.48 1.48 0 0 1-.807.691q-.209.073-.412.161l-.002.001a8 8 0 0 0-4.621 9.382V21H5V3Zm0 5h4l-4-4Z");
}

.zgdczbcxt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5.25M13 3l6 6m-6-6v6h6m-5 9a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="ft5dv1b6b"><path class="ghc_bh4yc"/><path class="zgdczbcxt"/></g>`,
		"fallback": "coolicons:file-clock-corner-duotone-sharp",
	});
}

export default Component;
