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
		"content": `<style>.hf5txab4a {
  fill: currentColor;
  d: path("M7.422 15.02a.75.75 0 0 1 .578.73v5.5a.75.75 0 0 1-1.5 0v-2.323l-1.33 2.658a.75.75 0 0 1-1.34 0L2.5 18.927v2.323a.75.75 0 0 1-1.5 0v-5.5a.75.75 0 0 1 1.42-.335l2.08 4.158l2.08-4.158a.75.75 0 0 1 .842-.394M12.25 15a.75.75 0 0 1 .75.75v3.69l1.22-1.22a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.22 1.22v-3.69a.75.75 0 0 1 .75-.75M12 8a2 2 0 0 0 2 2h6v10a2 2 0 0 1-2 2h-4.025l2.012-2.013c.641-.64.681-1.654.12-2.341l-.12-.133l-.133-.12A1.75 1.75 0 0 0 14 17.17v-1.42a1.75 1.75 0 1 0-3.5 0v1.42a1.75 1.75 0 0 0-1.5 0v-1.42a1.75 1.75 0 0 0-1.203-1.662l-.146-.041l-.148-.028a1.75 1.75 0 0 0-1.745.817l-.073.132L4.5 17.337l-.5-1V4a2 2 0 0 1 2-2h6zm7.5.5H14a.5.5 0 0 1-.5-.5V2.5z");
}
</style><path class="hf5txab4a"/>`,
		"fallback": "fluent:document-markdown-24-filled",
	});
}

export default Component;
