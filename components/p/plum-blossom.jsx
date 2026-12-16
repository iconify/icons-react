import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4b28p-zy.css';
import '../../css/r/r-vpihwjv.css';
import '../../css/b/b_y6u2zee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d4b28p-zy wm-k"/><path class="r-vpihwjv"/><circle class="b_y6u2zee wm-s"/></g>`,
		"fallback": "withicons:plum-blossom",
	});
}

export default Component;
