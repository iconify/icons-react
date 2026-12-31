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
		"content": `<style>.bnwpyvbhd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.471 11.118l7.941 4.235A3 3 0 0 1 19 21H5a3 3 0 0 1-1.412-5.647l7.941-4.235a1 1 0 0 1 .942 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ojy9uebke {
  d: path("M8 7a3.998 3.998 0 0 1 6-3.464A4 4 0 0 1 16 7c0 .744-.222 1.464-.657 2.069c-.334.463-.767.836-1.203 1.199c-.573.478-1.14.905-1.14 1.732a1 1 0 0 1-2 0c0-.744.222-1.464.657-2.069c.334-.463.767-.836 1.203-1.199c.649-.541 1.224-.984 1.13-1.934a1.997 1.997 0 0 0-2.757-1.645A2 2 0 0 0 10 7a1 1 0 0 1-2 0");
}
</style><g class="cuyn6tgcc"><path class="bnwpyvbhd"/><path class="ojy9uebke"/></g>`,
		"fallback": "coolicons:hanger-bulk",
	});
}

export default Component;
