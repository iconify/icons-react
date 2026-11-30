import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u7duk33qm.css';
import '../../css/w/w425-obbc.css';
import '../../css/e/ejnjzpbmg.css';
import '../../css/c/cnf6fnbyi.css';
import '../../css/q/qim3obwhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQZg3tcAI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u7duk33qm"/></mask><g mask="url(#SVGQZg3tcAI)"><path class="w425-obbc"/><path class="ejnjzpbmg"/></g><path class="cnf6fnbyi"/><path class="qim3obwhz"/></g>`,
		"fallback": "kineticons:coins-filled",
	});
}

export default Component;
