import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/no_ws5wsp.css';
import '../../css/w/wzkb1w5zy.css';
import '../../css/b/bx3p2rr3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="no_ws5wsp"/><rect class="wzkb1w5zy"/><rect class="bx3p2rr3r"/><line x1="9.25" x2="14.75" y1="9.5" y2="7"/><line x1="9.25" x2="14.75" y1="13.25" y2="10.75"/><line x1="9.25" x2="14.75" y1="17" y2="14.5"/></g>`,
		"fallback": "nodo:barber-pole",
	});
}

export default Component;
