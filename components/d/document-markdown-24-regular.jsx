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
		"content": `<style>.lobbnb41g {
  fill: currentColor;
  d: path("M7.422 15.02a.75.75 0 0 1 .578.73v5.5a.75.75 0 0 1-1.5 0v-2.323l-1.33 2.658a.75.75 0 0 1-1.34 0L2.5 18.927v2.323a.75.75 0 0 1-1.5 0v-5.5a.75.75 0 0 1 1.42-.335l2.08 4.158l2.08-4.158a.75.75 0 0 1 .842-.394M12.25 15a.75.75 0 0 1 .75.75v3.69l1.22-1.22a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.22 1.22v-3.69a.75.75 0 0 1 .75-.75m-.078-13c.53 0 1.04.21 1.415.586l5.827 5.827c.375.375.586.885.586 1.415V20a2 2 0 0 1-2 2h-4.025l1.5-1.5H18a.5.5 0 0 0 .5-.5V10H14a2 2 0 0 1-2-2V3.5H6a.5.5 0 0 0-.5.5v11.337l-1 2l-.5-1V4a2 2 0 0 1 2-2zM13.5 8a.5.5 0 0 0 .5.5h3.379L13.5 4.621z");
}
</style><path class="lobbnb41g"/>`,
		"fallback": "fluent:document-markdown-24-regular",
	});
}

export default Component;
