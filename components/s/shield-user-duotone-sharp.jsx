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
		"content": `<style>.d55lcdbyg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q4 3 8 3v4c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V6q4 0 8-3m-2 7a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8a5 5 0 0 1 8 0");
}

.ft5dv1b6b {
  fill: none;
}

.wo8g_qbke {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 3c2.332 1.748 5.039 2.999 8 3v4c-.003 5.351-3.324 8.92-8 11c-4.676-2.08-7.997-5.649-8-11V6c2.961-.001 5.668-1.252 8-3");
}
</style><g class="ft5dv1b6b"><path class="wo8g_qbke"/><path class="d55lcdbyg"/></g>`,
		"fallback": "coolicons:shield-user-duotone-sharp",
	});
}

export default Component;
