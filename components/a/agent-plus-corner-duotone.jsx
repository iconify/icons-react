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

.wdn-wu9fl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m2.809 6.146l-.904.427l.015.034l.014.035l.013.035l.012.036l.958-.286l.003.012a4 4 0 0 0-.686 1.197a1 1 0 0 1-.599.599a4.008 4.008 0 0 0-2.1 5.777V21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 1.809 1.146");
}

.zxa9pjbmh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8c.799 0 1.489.468 1.809 1.146M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m6 15h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="wdn-wu9fl"/><path class="zxa9pjbmh"/></g>`,
		"fallback": "coolicons:agent-plus-corner-duotone",
	});
}

export default Component;
