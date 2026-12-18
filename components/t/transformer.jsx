import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycj_s5kva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ycj_s5kva"/><line x1="12" x2="12" y1="4.5" y2="19.5"/></g>`,
		"fallback": "nodo:transformer",
	});
}

export default Component;
