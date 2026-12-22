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

.gvrv3vboj {
  d: path("m18.857 2.486l3 5a.996.996 0 0 1-.706 1.502l.839 5.871A1 1 0 0 1 21 16h-2v4h2a1 1 0 0 1 0 2H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11l-.319-.637l-.013-.027l-1.444-2.889a.999.999 0 1 1 1.788-.894L8 8.764l1.106-2.211a1 1 0 0 1 1.842.128l.001.002a1 1 0 0 1-.055.764L9.45 10.336l-.013.027l-.319.637l4.5 9H17v-4h-2a.998.998 0 0 1-.99-1.141l.839-5.871a.998.998 0 0 1-.706-1.502l3-5a.997.997 0 0 1 1.714 0M18 4.944l-1.369 2.281a1 1 0 0 1 .359.916L16.153 14h3.694l-.837-5.859a1 1 0 0 1 .359-.916ZM11.382 20L8 13.236L4.618 20Z");
}

.udpk-pm5i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18.857 2.486l3 5a.996.996 0 0 1-.706 1.502l.839 5.871A1 1 0 0 1 21 16h-6a.998.998 0 0 1-.99-1.141l.839-5.871a.998.998 0 0 1-.706-1.502l3-5a.997.997 0 0 1 1.714 0m-9.963 8.067l5 10A1 1 0 0 1 13 22H3a1 1 0 0 1-.894-1.447l5-10a.998.998 0 0 1 1.788 0");
}
</style><g class="cuyn6tgcc"><path class="udpk-pm5i"/><path class="gvrv3vboj"/></g>`,
		"fallback": "coolicons:tent-tree-bulk-sharp",
	});
}

export default Component;
