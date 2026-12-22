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

.mur0ybckk {
  d: path("M8.613 10H6a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0v-1a3 3 0 0 1 3-3h3V5.828a3 3 0 0 1 .879-2.121l.414-.414a2.414 2.414 0 0 1 3.414 0l.414.414A3 3 0 0 1 15 5.828V8h3a3 3 0 0 1 3 3v1a1 1 0 0 1-2 0v-1a1 1 0 0 0-1-1h-2.613l3.562 10.684a1.001 1.001 0 0 1-1.898.632L13.279 10h-2.558L6.949 21.316a1.001 1.001 0 0 1-1.898-.632ZM11 8h2V5.828a1 1 0 0 0-.293-.707l-.414-.414a.414.414 0 0 0-.586 0l-.414.414a1 1 0 0 0-.293.707Z");
}

.t31wmmlhc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12 15.764l2.106-4.211a1 1 0 1 1 1.788.894L13.618 17H17a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2h3.382l-2.276-4.553a1 1 0 1 1 1.788-.894Z");
}
</style><g class="cuyn6tgcc"><path class="t31wmmlhc"/><path class="mur0ybckk"/></g>`,
		"fallback": "coolicons:transmission-tower-bulk",
	});
}

export default Component;
