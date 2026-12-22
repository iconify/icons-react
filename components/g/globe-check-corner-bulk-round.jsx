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

.q8qo1uvyw {
  d: path("M8.029 9h3.942c-.066-1.152-.245-2.378-.655-3.457c-.169-.443-.382-.899-.718-1.242C10.439 4.139 10.235 4 10 4s-.439.139-.598.301c-.336.343-.549.799-.718 1.242c-.41 1.079-.589 2.305-.655 3.457m-2.003 2H3a1 1 0 0 1 0-2h3.026c.072-1.399.29-2.857.79-4.168c.267-.702.628-1.389 1.157-1.93C8.521 2.343 9.209 2 10 2s1.479.343 2.027.902c.529.541.89 1.228 1.157 1.93c.5 1.311.718 2.769.79 4.168H17a1 1 0 0 1 0 2H8.029c.066 1.152.245 2.378.655 3.457c.169.443.382.899.718 1.242c.159.162.363.301.598.301a1 1 0 0 1 0 2c-.791 0-1.479-.343-2.027-.902c-.529-.541-.89-1.228-1.157-1.93c-.5-1.311-.718-2.769-.79-4.168M17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}

.yypn85brk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.432 14.356l-2.316.772a3 3 0 0 0-1.27.777a2.95 2.95 0 0 0-.737 1.275a1 1 0 0 1-.798.712a8 8 0 0 1-9.121-6.158a7.999 7.999 0 0 1 14.093-6.686a8 8 0 0 1 .707 8.846a1 1 0 0 1-.558.462");
}
</style><g class="cuyn6tgcc"><path class="yypn85brk"/><path class="q8qo1uvyw"/></g>`,
		"fallback": "coolicons:globe-check-corner-bulk-round",
	});
}

export default Component;
