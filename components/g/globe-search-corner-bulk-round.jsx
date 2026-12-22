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
		"content": `<style>.at8v-kbla {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.164 16.014A.999.999 0 0 1 10 18A8.001 8.001 0 0 1 4.342 4.343a8 8 0 0 1 8.721-1.733A7.99 7.99 0 0 1 18 10a1 1 0 0 1-1.986.164a5.836 5.836 0 0 0-5.85 5.85");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ti01_l-4a {
  d: path("M8.029 9h3.942c-.066-1.152-.245-2.378-.655-3.457c-.169-.443-.382-.899-.718-1.242C10.439 4.139 10.235 4 10 4s-.439.139-.598.301c-.336.343-.549.799-.718 1.242c-.41 1.079-.589 2.305-.655 3.457m-2.003 2H3a1 1 0 0 1 0-2h3.026c.072-1.399.29-2.857.79-4.168c.267-.702.628-1.389 1.157-1.93C8.521 2.343 9.209 2 10 2s1.479.343 2.027.902c.529.541.89 1.228 1.157 1.93c.5 1.311.718 2.769.79 4.168H17a1 1 0 0 1 0 2H8.029c.066 1.152.245 2.378.655 3.457c.169.443.382.899.718 1.242c.159.162.363.301.598.301a1 1 0 0 1 0 2c-.791 0-1.479-.343-2.027-.902c-.529-.541-.89-1.228-1.157-1.93c-.5-1.311-.718-2.769-.79-4.168m11.881 8.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><g class="cuyn6tgcc"><path class="at8v-kbla"/><path class="ti01_l-4a"/></g>`,
		"fallback": "coolicons:globe-search-corner-bulk-round",
	});
}

export default Component;
