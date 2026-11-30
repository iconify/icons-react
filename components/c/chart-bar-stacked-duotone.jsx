import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/m9-_5v7jw.css';
import '../../css/w/ws6y_e2il.css';
import '../../css/v/vajax-0mf.css';
import '../../css/k/k8-kke3lt.css';
import '../../css/l/l8jgbobnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="m9-_5v7jw"/><path class="ws6y_e2il"/><path class="vajax-0mf"/><path class="k8-kke3lt"/><path class="l8jgbobnz"/></g>`,
		"fallback": "kineticons:chart-bar-stacked-duotone",
	});
}

export default Component;
