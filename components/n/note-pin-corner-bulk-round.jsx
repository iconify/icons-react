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

.ll6q8vbtx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.977 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v1.669a1 1 0 0 1-1.429.903a6 6 0 0 0-6.854 1.222a5.9 5.9 0 0 0-1.23 1.824c-.845 1.912-.52 4.111.386 5.938A1 1 0 0 1 10.977 21");
}

.znwteqb7e {
  d: path("M15.184 20.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="ll6q8vbtx"/><path class="znwteqb7e"/></g>`,
		"fallback": "coolicons:note-pin-corner-bulk-round",
	});
}

export default Component;
