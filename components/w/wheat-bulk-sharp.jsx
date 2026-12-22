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

.lqw72kbud {
  d: path("M12 8.466c.449-.552.91-1.1 1.471-1.543C14.202 6.347 15.062 6 16 6a1 1 0 0 1 0 2c-1.102 0-1.871 1.015-2.501 1.793q-.244.303-.499.597v1.591c1.076-.608 2.213-.871 3.438-.948A25 25 0 0 1 18 11a1 1 0 0 1 0 2c-.479 0-.959-.001-1.438.029c-1.405.088-2.5.455-3.562 1.401V21a1 1 0 0 1-2 0v-6.57c-1.062-.946-2.157-1.313-3.562-1.401C6.959 12.999 6.479 13 6 13a1 1 0 0 1 0-2c1.087 0 2.182.015 3.243.28a7 7 0 0 1 1.757.701V10.39q-.255-.294-.499-.597C9.871 9.015 9.102 8 8 8a1 1 0 0 1 0-2c.938 0 1.798.347 2.529.923c.561.443 1.022.991 1.471 1.543");
}

.t4p7s8bap {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.385 6.153c.409-.085.829-.12 1.247-.137C17.087 5.998 17.544 6 18 6a1 1 0 0 1 1 1c0 1.369.002 2.82-.65 4.063A1 1 0 0 1 19 12c-.001 4.557-2.443 6.999-7 7c-1.882 0-3.833-.42-5.207-1.793C5.42 15.833 5 13.882 5 12a1 1 0 0 1 .65-.937C4.998 9.82 5 8.369 5 7a1 1 0 0 1 1-1c.456 0 .913-.002 1.368.016c.418.017.838.052 1.247.137c.03-.49.146-.971.341-1.422a4.8 4.8 0 0 1 1.04-1.516a5.9 5.9 0 0 1 1.557-1.109a1 1 0 0 1 .894 0c1.575.787 2.828 2.236 2.938 4.047");
}
</style><g class="cuyn6tgcc"><path class="t4p7s8bap"/><path class="lqw72kbud"/></g>`,
		"fallback": "coolicons:wheat-bulk-sharp",
	});
}

export default Component;
