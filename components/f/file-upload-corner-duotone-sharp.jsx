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

.h5mlyl_5l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.535M19 11V9m-6-6l6 6m-6-6v6h6m2 9l-3-3l-3 3m3-3v6");
}

.n4mb6tb6h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2.12a4 4 0 0 0-.982-.12h-.03c-1.058 0-2.072.42-2.82 1.168l-3 3a4.01 4.01 0 0 0-.633 4.844V21H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="n4mb6tb6h"/><path class="h5mlyl_5l"/></g>`,
		"fallback": "coolicons:file-upload-corner-duotone-sharp",
	});
}

export default Component;
