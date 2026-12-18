import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alqejnjfr.css';
import '../../css/t/tcb1h8bbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="alqejnjfr"/><path class="tcb1h8bbm"/></g>`,
		"fallback": "nodo:onigiri",
	});
}

export default Component;
