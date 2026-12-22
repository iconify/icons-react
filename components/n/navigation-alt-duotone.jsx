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
		"content": `<style>.al49y8p6f {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 12l2.368 7.103a.828.828 0 0 1-1.157 1.003l-3.317-1.659a2 2 0 0 0-1.788 0l-3.317 1.659a.828.828 0 0 1-1.157-1.003l4.736-14.206c.202-.607 1.062-.607 1.264 0z");
}

.ft5dv1b6b {
  fill: none;
}

.wx_uwab7q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.368 19.103a.829.829 0 0 1-1.157 1.003l-3.317-1.659a2 2 0 0 0-1.788 0l-3.317 1.659a.829.829 0 0 1-1.157-1.003l4.736-14.206a.665.665 0 0 1 1.264 0Z");
}
</style><g class="ft5dv1b6b"><path class="wx_uwab7q"/><path class="al49y8p6f"/></g>`,
		"fallback": "coolicons:navigation-alt-duotone",
	});
}

export default Component;
