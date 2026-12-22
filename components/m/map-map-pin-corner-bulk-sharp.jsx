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

.ehvx26b1x {
  d: path("M10 3v15a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m6 3v3.071a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0m-.816 14.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}

.mzfuh3b0x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9.447 18.894l-.001.001l-5.999 2.999A1 1 0 0 1 2 21V6c0-.379.214-.725.553-.894l5.999-3a1 1 0 0 1 .895 0L15 4.882l5.553-2.776A1 1 0 0 1 22 3v7.248a1 1 0 0 1-1.571.821a5.9 5.9 0 0 0-2.937-1.055a6.03 6.03 0 0 0-5.444 2.589a5.9 5.9 0 0 0-1.037 2.945a1 1 0 0 1-.069.296l-1.014 2.528a1 1 0 0 1-.481.522");
}
</style><g class="cuyn6tgcc"><path class="mzfuh3b0x"/><path class="ehvx26b1x"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-bulk-sharp",
	});
}

export default Component;
