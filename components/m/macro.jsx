import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz9on2bwt.css';
import '../../css/b/b4gmjacvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fz9on2bwt"/><line x1="12" x2="12" y1="14" y2="21"/><path class="b4gmjacvf"/></g>`,
		"fallback": "nodo:macro",
	});
}

export default Component;
