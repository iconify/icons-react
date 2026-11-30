import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lbdidybwf.css';
import '../../css/l/l0zc9ibud.css';
import '../../css/l/l1jjkky7x.css';
import '../../css/o/ogqzkovor.css';
import '../../css/a/aha413bwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lbdidybwf"/><path class="lbdidybwf"/><path class="l0zc9ibud"/><path class="l1jjkky7x"/><path class="ogqzkovor"/><path class="aha413bwg"/></g>`,
		"fallback": "kineticons:backpack-duotone",
	});
}

export default Component;
