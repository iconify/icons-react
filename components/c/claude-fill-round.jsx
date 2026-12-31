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
		"content": `<style>.b0ye8g47x {
  fill: currentColor;
  d: path("m8.978 12.895l-6.008-.21a.999.999 0 1 1 .07-1.998l5.726.2L4.05 7.46a1 1 0 1 1 1.176-1.618l4.233 3.076L6.91 3.451a1 1 0 1 1 1.812-.846l2.884 6.183l1.091-5.617a1.001 1.001 0 0 1 1.964.382l-1.035 5.324l3.976-4.118a1 1 0 1 1 1.438 1.39l-4.183 4.332l5.832-1.029a1 1 0 0 1 .348 1.97l-4.024.709l4.176.965a.999.999 0 1 1-.45 1.948l-4.905-1.132l3.857 3.236a1 1 0 0 1-1.286 1.532l-2.703-2.268l1.564 2.709a1 1 0 0 1-1.732 1l-2.597-4.498l-.092 5.293a1.002 1.002 0 0 1-1.515.84a1 1 0 0 1-.485-.874l.092-5.294l-2.805 4.49a1 1 0 1 1-1.696-1.06l2.112-3.38l-2.855 1.999a1 1 0 0 1-1.148-1.638Z");
}
</style><path class="b0ye8g47x"/>`,
		"fallback": "coolicons:claude-fill-round",
	});
}

export default Component;
