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

.j-cm--b3e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.667 17a3.668 3.668 0 0 1-.7-7.267A4.7 4.7 0 0 1 6.88 7.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 13 17Z");
}

.x_n3ndbit {
  d: path("M14 3a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0Zm4.536 1.05a1 1 0 0 1 1.413 1.416l-.707.707a1 1 0 0 1-1.415-1.415h.001zm-.543 5.159a3 3 0 0 1-.798 1.837a1.002 1.002 0 0 1-1.464-1.364a.995.995 0 0 0 .087-1.256a.99.99 0 0 0-1.208-.347a.999.999 0 0 1-.954-1.747c.192-.13.461-.208.683-.259a3 3 0 0 1 1.488.043a3 3 0 0 1 2.166 3.093M20 8h1q.126 0 .248.031l.007.002A1 1 0 0 1 21 10h-1a1 1 0 0 1 0-2M7.895 19.447l-1 2a1 1 0 0 1-1.789-.894l1-2a1 1 0 1 1 1.789.894m4 0l-1 2a1 1 0 0 1-1.789-.894l1-2a1 1 0 1 1 1.789.894");
}
</style><g class="cuyn6tgcc"><path class="j-cm--b3e"/><path class="x_n3ndbit"/></g>`,
		"fallback": "coolicons:cloud-sun-rain-bulk-sharp",
	});
}

export default Component;
