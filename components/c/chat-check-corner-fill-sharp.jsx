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
		"content": `<style>.fdp3grnjr {
  fill: currentColor;
  d: path("M22 12a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-1.299-.348a2.96 2.96 0 0 0-1.321.254a2.96 2.96 0 0 0-1.078.805a2.96 2.96 0 0 0-.619 1.194a1 1 0 0 1-.968.75H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1Zm-6.293 5.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="fdp3grnjr"/>`,
		"fallback": "coolicons:chat-check-corner-fill-sharp",
	});
}

export default Component;
