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
		"content": `<style>.x4ytbo5tf {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm17 3H7a1 1 0 0 0-1 1v12a1 1 0 0 0 2 0V8h11a1 1 0 0 0 0-2");
}
</style><path class="x4ytbo5tf"/>`,
		"fallback": "coolicons:inner-shadow-fill-sharp",
	});
}

export default Component;
