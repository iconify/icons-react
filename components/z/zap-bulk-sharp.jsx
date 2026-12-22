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
		"content": `<style>.baoppdb9q {
  d: path("M14.75 3v6H19a1 1 0 0 1 .783 1.623l-8.75 11A1.002 1.002 0 0 1 9.25 21v-6H5a1 1 0 0 1-.783-1.623l8.75-11A1.002 1.002 0 0 1 14.75 3m-2 2.864L7.073 13h3.177a1 1 0 0 1 1 1v4.136L16.927 11H13.75a1 1 0 0 1-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xlb8e8qzt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.967 2.377A1.002 1.002 0 0 1 14.75 3v6H19a1 1 0 0 1 .783 1.623l-8.75 11A1.002 1.002 0 0 1 9.25 21v-6H5a1 1 0 0 1-.783-1.623Z");
}
</style><g class="cuyn6tgcc"><path class="xlb8e8qzt"/><path class="baoppdb9q"/></g>`,
		"fallback": "coolicons:zap-bulk-sharp",
	});
}

export default Component;
