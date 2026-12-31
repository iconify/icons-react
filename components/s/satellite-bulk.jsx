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
		"content": `<style>.cusbjtbju {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.914 10.5a2 2 0 0 1-2.828 0L3 9.414a2 2 0 0 1 0-2.828L6.586 3a2 2 0 0 1 2.828 0L10.5 4.086a2 2 0 0 1 0 2.828L9.414 8l.836.836l.336-.336a2 2 0 0 1 2.828 0l2.086 2.086a2 2 0 0 1 0 2.828l-.336.336l.836.836l1.086-1.086a2 2 0 0 1 2.828 0L21 14.586a2 2 0 0 1 0 2.828L17.414 21a2 2 0 0 1-2.828 0L13.5 19.914a2 2 0 0 1 0-2.828L14.586 16l-.836-.836l-.336.336a2 2 0 0 1-2.828 0L8.5 13.414a2 2 0 0 1 0-2.828l.336-.336L8 9.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u9t9celve {
  d: path("M9.207 16.207a.999.999 0 1 1-1.414-1.414l1.75-1.75a.999.999 0 1 1 1.414 1.414Zm-2.321 5.164a8 8 0 0 1-2.543-1.714a8 8 0 0 1-1.714-2.543A7.9 7.9 0 0 1 2 14a1 1 0 0 1 2 0a5.98 5.98 0 0 0 1.757 4.243A5.98 5.98 0 0 0 10 20a1 1 0 0 1 0 2a7.9 7.9 0 0 1-3.114-.629");
}
</style><g class="cuyn6tgcc"><path class="cusbjtbju"/><path class="u9t9celve"/></g>`,
		"fallback": "coolicons:satellite-bulk",
	});
}

export default Component;
