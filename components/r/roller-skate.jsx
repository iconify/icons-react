import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-s4-ebsx.css';
import '../../css/t/ti67b06nl.css';
import '../../css/o/ork9szb0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l-s4-ebsx"/><line x1="8.5" x2="11.5" y1="5.75" y2="5.75"/><line x1="8.5" x2="11.5" y1="8.5" y2="8.5"/><circle class="ti67b06nl"/><circle class="ork9szb0u"/></g>`,
		"fallback": "nodo:roller-skate",
	});
}

export default Component;
