import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/g/gi06f9byz.css';
import '../../css/p/pim7erfmu.css';
import '../../css/u/uimfufecn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="gi06f9byz"/><path class="pim7erfmu"/><path class="uimfufecn"/></g>`,
		"fallback": "kineticons:circle-pound-sterling-duotone",
	});
}

export default Component;
