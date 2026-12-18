import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/p/pfpt48slt.css';
import '../../css/d/dcgw77bis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="pfpt48slt"/><line x1="17.08" x2="20.31" y1="14.1" y2="15.44"/><line x1="14.1" x2="15.44" y1="17.08" y2="20.31"/><line x1="9.9" x2="8.56" y1="17.08" y2="20.31"/><line x1="6.92" x2="3.69" y1="14.1" y2="15.44"/><line x1="6.92" x2="3.69" y1="9.9" y2="8.56"/><line x1="9.9" x2="8.56" y1="6.92" y2="3.69"/><line x1="14.1" x2="15.44" y1="6.92" y2="3.69"/><line x1="17.08" x2="20.31" y1="9.9" y2="8.56"/><circle class="dcgw77bis"/><line x1="13.5" x2="15.5" y1="12" y2="12"/><line x1="12" x2="12" y1="13.5" y2="15.5"/><line x1="10.5" x2="8.5" y1="12" y2="12"/><line x1="12" x2="12" y1="10.5" y2="8.5"/></g>`,
		"fallback": "nodo:roulette",
	});
}

export default Component;
