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
		"content": `<style>.ak_sidrgy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5.983M13 3l6 6m-6-6v6h6m-2 12c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}

.ft5dv1b6b {
  fill: none;
}

.yogk5wbcm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-5.7l-.347.979c-.09.253-.246.477-.451.649a7 7 0 0 0-1.108 1.168l-.034.047c-1.799 2.423-1.689 5.512-.377 8.157v1H5V3h8Zm-2-1l-4-4v4Zm0 13c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}
</style><g class="ft5dv1b6b"><path class="yogk5wbcm"/><path class="ak_sidrgy"/></g>`,
		"fallback": "coolicons:file-pin-corner-duotone-sharp",
	});
}

export default Component;
