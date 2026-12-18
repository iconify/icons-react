import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfmbccbwc.css';
import '../../css/g/g7gtshbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yfmbccbwc"/><line x1="2.75" x2="18.25" y1="11.5" y2="11.5"/><path class="g7gtshbnp"/><line x1="17.5" x2="21.25" y1="15" y2="15"/></g>`,
		"fallback": "nodo:pressure-cooker",
	});
}

export default Component;
