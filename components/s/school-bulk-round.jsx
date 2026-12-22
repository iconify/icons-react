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

.da05nfxdz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5.553 5.106l4-2a5.47 5.47 0 0 1 4.894 0l4 2A1 1 0 0 1 19 6v4.478c1.405 1.023 2.999 2.668 3 4.522v2a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5v-2c.001-1.854 1.595-3.499 3-4.522V6c0-.379.214-.725.553-.894");
}

.kxclo-b8r {
  d: path("m3.553 6.105l6-2.999a5.47 5.47 0 0 1 4.894 0l6 2.999c.236.119.416.325.501.576l.001.002a1.001 1.001 0 0 1-1.396 1.212l-.889-.444l-.027-.014l-5.084-2.543a3.48 3.48 0 0 0-3.106 0L5.363 7.437l-.027.014l-.889.443a1 1 0 1 1-.894-1.788ZM9 10a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M9 21v-3a3 3 0 1 1 6 0v3a1 1 0 0 1-2 0v-3a1 1 0 0 0-2 0v3a1 1 0 0 1-2 0");
}
</style><g class="cuyn6tgcc"><path class="da05nfxdz"/><path class="kxclo-b8r"/></g>`,
		"fallback": "coolicons:school-bulk-round",
	});
}

export default Component;
