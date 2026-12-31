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
		"content": `<style>.ru8v9wpqq {
  fill: currentColor;
  d: path("M11.814 3.772a2 2 0 0 1 2.202-.424l4.54 1.945a2.356 2.356 0 0 1 .737 3.828l-4.172 4.172a2.353 2.353 0 0 1-3.828-.737L9.724 8.894l-3.211 3.853a1 1 0 0 0-.168.991L8.693 20H13a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h2.557l-2.085-5.56a3 3 0 0 1 .504-2.974L9.232 6.36a1 1 0 0 1 .061-.067l.001-.001Z");
}
</style><path class="ru8v9wpqq"/>`,
		"fallback": "coolicons:desk-lamp-fill-round",
	});
}

export default Component;
