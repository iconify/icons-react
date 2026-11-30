import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ne9bbkb0n.css';
import '../../css/z/zhtq0e5_l.css';
import '../../css/c/co574abcp.css';
import '../../css/p/pz1z3jozy.css';
import '../../css/u/ukf-arbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ne9bbkb0n"/><path class="zhtq0e5_l"/><path class="co574abcp"/><path class="pz1z3jozy"/><path class="ukf-arbbc"/><path class="ne9bbkb0n"/></g>`,
		"fallback": "kineticons:pizza-duotone",
	});
}

export default Component;
