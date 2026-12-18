import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wuu_n-sll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wuu_n-sll"/><line x1="3.5" x2="10.5" y1="7" y2="7"/><line x1="3.5" x2="10.5" y1="17" y2="17"/></g>`,
		"fallback": "nodo:multi-cursor",
	});
}

export default Component;
