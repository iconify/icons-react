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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.nmzokmwov {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.048 22H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908v.601a.998.998 0 0 1-1.412.911l-.316-.143a3.01 3.01 0 0 0-3.3.504a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979a6.95 6.95 0 0 0 .916 3.525A1 1 0 0 1 12.048 22");
}

.xy14l6bff {
  d: path("M14 17a2 2 0 0 1 2-2c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0c.336.335.792.707 1.293.707a2 2 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17");
}
</style><g class="cuyn6tgcc"><path class="nmzokmwov"/><path class="xy14l6bff"/></g>`,
		"fallback": "coolicons:house-shield-corner-bulk",
	});
}

export default Component;
