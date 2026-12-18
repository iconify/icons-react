import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l03c8-bte.css';
import '../../css/v/vuhiijbuz.css';
import '../../css/s/slqayr0zi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l03c8-bte"/><path class="vuhiijbuz"/><path class="slqayr0zi"/><line x1="9.5" x2="14.5" y1="11" y2="13"/></g>`,
		"fallback": "nodo:blockchain",
	});
}

export default Component;
