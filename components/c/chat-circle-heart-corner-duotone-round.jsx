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

.l4ovqw_xy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.044 20.944A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.934-4.419M18 16.75c-.75-1.5-3-1.5-3 0s3 3 3 3s3-1.5 3-3s-2.25-1.5-3 0");
}

.la9pws53w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20.941 11.742a5.5 5.5 0 0 0-1.16-.122h-3.562a5.4 5.4 0 0 0-2.055.395c-1.942.792-3.162 2.643-3.164 4.735c0 1.144.395 2.261 1.039 3.199l.005.995A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.945 8.945 0 1 1 16.941-4.258M18 19.75s-3-1.5-3-3s2.25-1.5 3 0c.75-1.5 3-1.5 3 0s-3 3-3 3");
}
</style><g class="ft5dv1b6b"><path class="la9pws53w"/><path class="l4ovqw_xy"/></g>`,
		"fallback": "coolicons:chat-circle-heart-corner-duotone-round",
	});
}

export default Component;
