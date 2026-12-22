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

.lav1sm0ba {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 20l-5 1l1-5a8.944 8.944 0 1 1 16.766-5.779M14 21v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}

.rajugknvs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20.766 10.221l-.971.197a4.01 4.01 0 0 0-4.627.75l-4 4a4 4 0 0 0-.539.669l-2.82 3.181L8 20l-5 1l1-5a8.944 8.944 0 1 1 16.766-5.779M14 18l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}
</style><g class="ft5dv1b6b"><path class="rajugknvs"/><path class="lav1sm0ba"/></g>`,
		"fallback": "coolicons:chat-circle-edit-corner-duotone-round",
	});
}

export default Component;
