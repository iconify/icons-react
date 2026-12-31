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

.nb1n0ob3o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2.065c-.73-.104-1.489-.11-2.199.114a1 1 0 0 1-.602-.001A4 4 0 0 0 15 11a6.994 6.994 0 0 0-6.738 8.921l-.242.958A4.005 4.005 0 0 1 5 17V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}

.sb1mdxspk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 3.02 3.879M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-4 12a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}
</style><g class="ft5dv1b6b"><path class="nb1n0ob3o"/><path class="sb1mdxspk"/></g>`,
		"fallback": "coolicons:file-link-corner-duotone-round",
	});
}

export default Component;
