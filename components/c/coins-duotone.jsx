import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ejnjzpbmg.css';
import '../../css/c/cnf6fnbyi.css';
import '../../css/e/eajinzbvc.css';
import '../../css/q/qim3obwhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ejnjzpbmg"/><path class="cnf6fnbyi"/><path class="eajinzbvc"/><path class="qim3obwhz"/><path class="ejnjzpbmg"/></g>`,
		"fallback": "kineticons:coins-duotone",
	});
}

export default Component;
