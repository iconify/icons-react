import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vgsufhi1n.css';
import '../../css/u/ukv68377l.css';
import '../../css/e/ein4b3bvy.css';
import '../../css/h/h5z3brl0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vgsufhi1n"/><path class="ukv68377l"/><path class="ein4b3bvy"/><path class="ukv68377l"/><path class="h5z3brl0k"/></g>`,
		"fallback": "kineticons:store-duotone",
	});
}

export default Component;
