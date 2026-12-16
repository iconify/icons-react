import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ocnol1b_l.css';
import '../../css/e/e7ft8bcmq.css';
import '../../css/f/f7gj-mmsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ocnol1b_l"/><path class="e7ft8bcmq wm-a"/><path class="f7gj-mmsu wm-s"/></g>`,
		"fallback": "withicons:shopping-cart-x",
	});
}

export default Component;
