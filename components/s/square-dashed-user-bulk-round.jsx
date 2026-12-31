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

.hu-aszt4g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 10a4 4 0 1 1 8 0a4 4 0 0 1-8 0m10 12H6a1 1 0 0 1-.923-1.385A7.49 7.49 0 0 1 12 16c1.482 0 2.928.437 4.16 1.26a7.5 7.5 0 0 1 2.763 3.355A1.002 1.002 0 0 1 18 22");
}

.oo2wwccyj {
  d: path("M2.315 4.443c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 6 2a1 1 0 0 1 0 2c-.533 0-1.039.207-1.414.586A1.98 1.98 0 0 0 4 6a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557M14 2a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Zm5.557.315c.476.2.907.491 1.271.857A3.98 3.98 0 0 1 22 6a1 1 0 0 1-2 0c0-.533-.207-1.039-.586-1.414A1.98 1.98 0 0 0 18 4a1 1 0 0 1 0-2a4 4 0 0 1 1.557.315M8.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556M2 10a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0Zm18 4v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0M5.413 19.913a7.499 7.499 0 0 1 13.174 0A2.005 2.005 0 0 0 20 18a1 1 0 0 1 2 0a3.98 3.98 0 0 1-1.172 2.828A3.98 3.98 0 0 1 18 22a1 1 0 0 1-.923-.615l-.001-.003a5.498 5.498 0 0 0-10.153.003A1 1 0 0 1 6 22a3.98 3.98 0 0 1-2.828-1.172A3.98 3.98 0 0 1 2 18a1 1 0 0 1 2 0c0 .877.575 1.654 1.413 1.913M10 20h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="hu-aszt4g"/><path class="oo2wwccyj"/></g>`,
		"fallback": "coolicons:square-dashed-user-bulk-round",
	});
}

export default Component;
