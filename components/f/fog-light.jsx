import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fyq3bsb0x.css';
import '../../css/z/z0j07tbnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fyq3bsb0x"/><line x1="10.5" x2="3.5" y1="7" y2="8.5"/><line x1="10.5" x2="3.5" y1="11.25" y2="12.75"/><line x1="10.5" x2="3.5" y1="15.5" y2="17"/><path class="z0j07tbnz"/></g>`,
		"fallback": "nodo:fog-light",
	});
}

export default Component;
