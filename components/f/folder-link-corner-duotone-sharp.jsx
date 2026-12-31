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
		"content": `<style>.aj--pacij {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.071 20H3V4h7l2 2h9v5.291M15 21a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}

.ft5dv1b6b {
  fill: none;
}

.u44dygboa {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.291h-.981A7 7 0 0 0 18 11a4 4 0 0 0-1.199.179a1 1 0 0 1-.602-.001A4 4 0 0 0 15 11a6.998 6.998 0 0 0-6.929 8.052V20H3V4h7Z");
}
</style><g class="ft5dv1b6b"><path class="u44dygboa"/><path class="aj--pacij"/></g>`,
		"fallback": "coolicons:folder-link-corner-duotone-sharp",
	});
}

export default Component;
