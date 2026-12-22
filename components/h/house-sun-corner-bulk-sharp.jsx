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

.t8jh3siyy {
  d: path("M15.5 12a1 1 0 0 1 2 0v.5a1 1 0 0 1-2 0Zm-2.889 2.025a.999.999 0 1 1 1.414-1.414l.354.353c.39.391.39 1.024 0 1.415c-.391.39-1.024.39-1.415 0Zm6.364-1.414a.999.999 0 1 1 1.414 1.414l-.353.354a1 1 0 0 1-1.415-1.415Zm-4.317 3.11a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M12 17.5a1 1 0 0 1 0-2h.5a1 1 0 0 1 0 2Zm9-2a1 1 0 0 1 0 2h-.5a1 1 0 0 1 0-2Zm-6.975 4.889a.999.999 0 1 1-1.414-1.414l.353-.354a1 1 0 0 1 1.415 1.415Zm6.364-1.414a.999.999 0 1 1-1.414 1.414l-.354-.353a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0ZM17.5 21a1 1 0 0 1-2 0v-.5a1 1 0 0 1 2 0Z");
}

.uo3dbccgj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l5.825 5.097a1 1 0 0 1-.815 1.741a7.5 7.5 0 0 0-7.427 3.271a7.5 7.5 0 0 0-.112 8.115A.998.998 0 0 1 9.281 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="uo3dbccgj"/><path class="t8jh3siyy"/></g>`,
		"fallback": "coolicons:house-sun-corner-bulk-sharp",
	});
}

export default Component;
