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

.nce2jhbjj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5.829M13 3l6 6m-6-6v6h6m-6 4.889V13h2.667l.889 2.222l-1.334 1.334l2.222 2.222l1.334-1.334l2.222.89V21h-.889A7.11 7.11 0 0 1 13 13.889");
}

.pu4wucbiu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-6.202A3.997 3.997 0 0 0 9 13v.889a11.06 11.06 0 0 0 1.835 6.13c.107.164.164.355.165.551V21H5V3h8Zm-2-1l-4-4v4Zm-4 5h2.667l.889 2.222l-1.334 1.334l2.222 2.222l1.334-1.334l2.222.889V21h-.889A7.11 7.11 0 0 1 13 13.889Z");
}
</style><g class="ft5dv1b6b"><path class="pu4wucbiu"/><path class="nce2jhbjj"/></g>`,
		"fallback": "coolicons:file-phone-corner-duotone-sharp",
	});
}

export default Component;
