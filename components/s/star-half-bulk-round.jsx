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

.j94vle20x {
  d: path("M12 2.618a1.49 1.49 0 0 1 1.341.829l.652 1.302l.011.023l1.656 3.312l2.979.426h.003l2.509.359A1.497 1.497 0 0 1 22 11.414l-3.929 3.929v.001l.751 4.506a1.508 1.508 0 0 1-2.149 1.604h-.001l-.013-.007L12 19.118l-4.658 2.329a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l5.491-.785l2.318-4.637a1.5 1.5 0 0 1 1.328-.829Zm-1.871 6.361a2 2 0 0 1-1.506 1.085l-4.502.643l3.222 3.222a2 2 0 0 1 .559 1.743l-.593 3.555l3.797-1.898c.274-.138.576-.21.883-.211H12a2 2 0 0 1 .894.211l.639.32l.027.013l3.131 1.565l-.593-3.555a2 2 0 0 1 .559-1.743l3.221-3.222l-1.516-.217h-.003l-2.982-.426a2 2 0 0 1-.296-.065l-.003-.001a2 2 0 0 1-1.207-1.019L12 5.236Z");
}

.v-r84n2em {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12 19.118l-4.658 2.329a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l5.491-.785l2.318-4.637c.253-.509.773-.83 1.342-.829a1 1 0 0 1 1 1v14.5a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="v-r84n2em"/><path class="j94vle20x"/></g>`,
		"fallback": "coolicons:star-half-bulk-round",
	});
}

export default Component;
