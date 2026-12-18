import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j45z16fpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="4.5" y2="4.5"/><line x1="3.5" x2="10" y1="9.5" y2="9.5"/><line x1="3.5" x2="8" y1="14.5" y2="14.5"/><line x1="3.5" x2="11.5" y1="19.5" y2="19.5"/><circle class="j45z16fpu"/><line x1="18.25" x2="20.5" y1="16.75" y2="19"/></g>`,
		"fallback": "nodo:text-search",
	});
}

export default Component;
