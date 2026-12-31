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

.od8hpqaaj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.048 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.487.426.887.942 1.176 1.521c.291.578.466 1.207.516 1.851a1 1 0 0 1-1.408.991l-.304-.137a3.01 3.01 0 0 0-3.301.503a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979a6.95 6.95 0 0 0 .916 3.525A1 1 0 0 1 12.048 22");
}

.xy14l6bff {
  d: path("M14 17a2 2 0 0 1 2-2c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0c.336.335.792.707 1.293.707a2 2 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17");
}
</style><g class="cuyn6tgcc"><path class="od8hpqaaj"/><path class="xy14l6bff"/></g>`,
		"fallback": "coolicons:house-shield-corner-bulk-round",
	});
}

export default Component;
