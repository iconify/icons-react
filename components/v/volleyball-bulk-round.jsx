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

.ipnqrctta {
  d: path("M12.72 12.903a9.6 9.6 0 0 1-2.772 3.73c-1.338 1.099-2.926 1.805-4.615 2.161a.998.998 0 1 1-.412-1.956a9.1 9.1 0 0 0 2.713-1.023c-.846-1.538-1.707-3.073-2.381-4.696C4.61 9.571 4.12 7.911 4.106 6.223a1 1 0 0 1 2-.016c.011 1.419.454 2.845.994 4.145c.606 1.46 1.375 2.846 2.137 4.229a7.7 7.7 0 0 0 1.621-2.409C8.785 9.425 8.391 6.07 9.449 2.829a1.002 1.002 0 0 1 1.902.622a9 9 0 0 0-.471 2.861c1.754.036 3.513.058 5.256.286c1.662.217 3.345.622 4.814 1.454a1 1 0 1 1-.986 1.74c-1.235-.699-2.692-1.028-4.087-1.211c-1.568-.205-3.152-.232-4.731-.263a7.7 7.7 0 0 0 1.276 2.607c3.416-.422 6.518.914 8.795 3.451a1 1 0 1 1-1.488 1.336a9.1 9.1 0 0 0-2.242-1.838c-.909 1.501-1.808 3.014-2.877 4.41c-1.019 1.33-2.211 2.585-3.666 3.441a1 1 0 0 1-1.014-1.724c1.223-.72 2.236-1.816 3.092-2.934c.962-1.255 1.778-2.613 2.594-3.965a7.7 7.7 0 0 0-2.896-.199");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="ipnqrctta"/></g>`,
		"fallback": "coolicons:volleyball-bulk-round",
	});
}

export default Component;
