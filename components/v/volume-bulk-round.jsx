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

.ix_qb3dtx {
  d: path("M12 17a2.32 2.32 0 0 1-1.276 2.086c-.379.19-.801.269-1.222.217a2.06 2.06 0 0 1-1.209-.596l-1-1C6.98 17.395 6.468 17 6 17H5a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h1c.468 0 .98-.395 1.293-.707l1-1a2.06 2.06 0 0 1 1.209-.596c.421-.052.843.027 1.222.217A2.32 2.32 0 0 1 12 7ZM9.707 6.707l-1 1C7.992 8.422 7.039 9 6 9H5a.997.997 0 0 0-1 1v4a.997.997 0 0 0 1 1h1c1.039 0 1.992.578 2.707 1.293l1 1c.037.037.078.027.123.004c.116-.058.17-.17.17-.297V7c0-.127-.054-.239-.17-.297c-.045-.023-.086-.033-.123.004");
}

.zrip-1dll {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 7v10a2.32 2.32 0 0 1-1.276 2.086c-.379.19-.801.269-1.222.217a2.06 2.06 0 0 1-1.209-.596l-1-1C6.98 17.395 6.468 17 6 17H5a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h1c.468 0 .98-.395 1.293-.707l1-1a2.06 2.06 0 0 1 1.209-.596c.421-.052.843.027 1.222.217A2.32 2.32 0 0 1 12 7");
}
</style><g class="cuyn6tgcc"><path class="zrip-1dll"/><path class="ix_qb3dtx"/></g>`,
		"fallback": "coolicons:volume-bulk-round",
	});
}

export default Component;
