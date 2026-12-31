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

.ogyfqir2o {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8M4 8l1-2c.613-1.226 1.774-2 3-2h8c1.226 0 2.387.774 3 2l1 2M4 8h16");
}

.yr6a0z53d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m4 8l1-2c.569-1.137 1.695-1.999 3-2h8c1.305.001 2.431.863 3 2l1 2Z");
}
</style><g class="ft5dv1b6b"><path class="yr6a0z53d"/><path class="ogyfqir2o"/></g>`,
		"fallback": "coolicons:package-duotone-round",
	});
}

export default Component;
