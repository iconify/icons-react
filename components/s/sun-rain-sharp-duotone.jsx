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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.in_mdjbtx {
  d: path("M3 16H21M7.276 19.447L5.724 22.553M12.276 19.447L10.724 22.553M17.276 19.447L15.724 22.553");
}

.sd8i1qboy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.5 13V12C6.5 8.9627 8.9627 6.5 12 6.5C15.0373 6.5 17.5 8.9627 17.5 12V13Z");
  stroke: none;
}

.up1n53bos {
  stroke-opacity: 0.4;
  d: path("M1 12H4.5M19.5 12H23M4.636 4.636L6.282 6.282M19.364 4.636L17.718 6.282M12 4.5V1");
}
</style><g class="gp_8x1bzb"><path class="sd8i1qboy"/><path class="up1n53bos"/><path class="in_mdjbtx"/></g>`,
		"fallback": "keyline-icons:sun-rain-sharp-duotone",
	});
}

export default Component;
