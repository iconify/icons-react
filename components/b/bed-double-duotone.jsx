import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uhv214b7n.css';
import '../../css/g/g-j9dsueb.css';
import '../../css/p/p6ms0lbdw.css';
import '../../css/l/lh_8lcb-x.css';
import '../../css/b/bod4n0b3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uhv214b7n"/><path class="g-j9dsueb"/><path class="p6ms0lbdw"/><path class="lh_8lcb-x"/><path class="bod4n0b3z"/></g>`,
		"fallback": "kineticons:bed-double-duotone",
	});
}

export default Component;
