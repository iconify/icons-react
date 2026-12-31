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

.i1zbbubht {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H19a3 3 0 0 1 3 3v3.96a.998.998 0 0 1-1.411.911l-1.316-.594a3.01 3.01 0 0 0-3.301.504a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979c-.012.908.155 1.81.49 2.654A.998.998 0 0 1 11.56 21H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.xy14l6bff {
  d: path("M14 17a2 2 0 0 1 2-2c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0c.336.335.792.707 1.293.707a2 2 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17");
}
</style><g class="cuyn6tgcc"><path class="i1zbbubht"/><path class="xy14l6bff"/></g>`,
		"fallback": "coolicons:folder-shield-corner-bulk",
	});
}

export default Component;
