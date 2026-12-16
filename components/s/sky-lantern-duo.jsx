import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h77l56x-o.css';
import '../../css/s/sth58obfu.css';
import '../../css/l/lqrvfdczb.css';
import '../../css/d/dgfiv57yg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h77l56x-o"/><path class="sth58obfu"/><path class="lqrvfdczb wm-a"/><path class="dgfiv57yg wm-a"/></g>`,
		"fallback": "withicons:sky-lantern-duo",
	});
}

export default Component;
