import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/daeufvbsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="daeufvbsj"/><line x1="8" x2="9" y1="7.25" y2="6.75"/><line x1="11.5" x2="12.5" y1="5.75" y2="5.75"/><line x1="15" x2="16" y1="6.75" y2="7.25"/></g>`,
		"fallback": "nodo:burger",
	});
}

export default Component;
