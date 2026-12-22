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
		"content": `<style>.fz-kzbcvz {
  fill: currentColor;
  d: path("m2.019 20.804l.935-4.673a9.946 9.946 0 1 1 18.99-4.012a1 1 0 0 1-1.236.96a3 3 0 0 0-.704-.079h-3.995A2.985 2.985 0 0 0 13 16.009v3.995c0 .237.023.474.079.704a1 1 0 0 1-.96 1.236a9.95 9.95 0 0 1-4.25-.898l-4.673.935a1 1 0 0 1-1.177-1.177m14.688-5.511L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="fz-kzbcvz"/>`,
		"fallback": "coolicons:chat-circle-close-corner-fill-sharp",
	});
}

export default Component;
