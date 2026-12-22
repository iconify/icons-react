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
		"content": `<style>.ja55zefhu {
  fill: currentColor;
  d: path("M15 4.586L16.586 3a2 2 0 0 1 2.828 0L21 4.586a2 2 0 0 1 0 2.828L19.414 9ZM8 12c0-.265.105-.52.293-.707L13.586 6L18 10.414l-5.293 5.293A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Zm-5.707 8.293l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414L6 19.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414M21 20a1 1 0 0 1 0 2h-8a1 1 0 0 1 0-2Z");
}
</style><path class="ja55zefhu"/>`,
		"fallback": "coolicons:text-edit-fill-round",
	});
}

export default Component;
