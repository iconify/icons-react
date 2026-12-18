import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmf04ub9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xmf04ub9v"/><line x1="10" x2="15.25" y1="6.25" y2="6.25"/><line x1="13" x2="17" y1="10.25" y2="9.5"/></g>`,
		"fallback": "nodo:ski-boot",
	});
}

export default Component;
