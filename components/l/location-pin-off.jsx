import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uy1t4fbtg.css';
import '../../css/u/u43sb5bsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uy1t4fbtg"/><path class="u43sb5bsn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:location-pin-off",
	});
}

export default Component;
