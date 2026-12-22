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
		"content": `<style>.lkmdtjbwl {
  fill: currentColor;
  d: path("m18.875 13.875l-1.293 1.293a1 1 0 0 1-1.175.177a3.004 3.004 0 0 0-4.317 3.406A1 1 0 0 1 11.137 20a9.002 9.002 0 1 1 4.512-16.707a9 9 0 0 1 4.163 9.543a1 1 0 0 1-.439.638q-.27.174-.498.401M12 7a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h3a1 1 0 0 0 0-2h-2Zm5 11.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}
</style><path class="lkmdtjbwl"/>`,
		"fallback": "coolicons:clock-check-fill-sharp",
	});
}

export default Component;
