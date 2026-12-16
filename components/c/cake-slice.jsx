import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jpwbj7bkq.css';
import '../../css/w/w9xrz5bdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jpwbj7bkq"/><path class="w9xrz5bdh wm-a"/></g>`,
		"fallback": "withicons:cake-slice",
	});
}

export default Component;
