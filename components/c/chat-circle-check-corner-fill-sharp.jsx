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
		"content": `<style>.x_jyvacfs {
  fill: currentColor;
  d: path("m2.019 20.804l.935-4.673A9.94 9.94 0 0 1 5.877 4.165a9.94 9.94 0 0 1 15.611 4.859c.303.962.456 1.966.456 2.975A1 1 0 0 1 20.945 13h-.001q-.19 0-.378.027l-.014.002a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.108.108a.999.999 0 0 1-.676 1.707a9.95 9.95 0 0 1-4.438-.894l-4.673.935a1 1 0 0 1-1.177-1.177m13.688-3.511L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="x_jyvacfs"/>`,
		"fallback": "coolicons:chat-circle-check-corner-fill-sharp",
	});
}

export default Component;
