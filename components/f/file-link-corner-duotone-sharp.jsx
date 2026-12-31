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
		"content": `<style>.ebzk3o5mo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h3.291M19 11V9m-6-6l6 6m-6-6v6h6m-4 12a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}

.ft5dv1b6b {
  fill: none;
}

.o-bvo5b8r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2.065c-.73-.104-1.489-.11-2.199.114a1 1 0 0 1-.602-.001A4 4 0 0 0 15 11a6.7 6.7 0 0 0-2.665.521a7.004 7.004 0 0 0-4.044 8.501V21H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="o-bvo5b8r"/><path class="ebzk3o5mo"/></g>`,
		"fallback": "coolicons:file-link-corner-duotone-sharp",
	});
}

export default Component;
