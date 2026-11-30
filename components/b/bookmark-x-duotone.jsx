import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e1dc4kxno.css';
import '../../css/m/mp38dnj7v.css';
import '../../css/o/oda85tbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e1dc4kxno"/><path class="mp38dnj7v"/><path class="e1dc4kxno"/><path class="oda85tbgd"/></g>`,
		"fallback": "kineticons:bookmark-x-duotone",
	});
}

export default Component;
