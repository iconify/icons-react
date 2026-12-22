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
		"content": `<style>.f48q7bcxi {
  fill: currentColor;
  d: path("m4.293 5.293l3-3a1 1 0 0 1 1.414 0L12 5.586l2.293-2.293a1 1 0 0 1 1.414 0l2 2a.999.999 0 1 1-1.414 1.414L15 5.414l-2.293 2.293a1 1 0 0 1-1.414 0L8 4.414L5.707 6.707a.999.999 0 1 1-1.414-1.414m4.071 5.638l.321.961L14 11.133V10a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2h-3v.586l2.438 2.437a4 4 0 1 1-2.361.468l-.922-.921l-3.323 4.985A1 1 0 0 1 11 19H9.874a4 4 0 0 1-4.4 2.965a4 4 0 0 1 .088-7.942l1.294-1.293L6.279 11H4a1 1 0 0 1 0-2h4a1 1 0 0 1 .364 1.931m-.441 3.56A4 4 0 0 1 9.874 17h.591l2.462-3.694l-4.456.637ZM6 19a1 1 0 1 0 0-2a1 1 0 0 0 0 2m12 0a1 1 0 1 0 0-2a1 1 0 0 0 0 2");
}
</style><path class="f48q7bcxi"/>`,
		"fallback": "coolicons:bike-mountain-fill-sharp",
	});
}

export default Component;
