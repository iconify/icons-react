import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/msvmsub2l.css';
import '../../css/d/d82fiobhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="msvmsub2l"/><path class="d82fiobhl"/><line x1="11.25" x2="17" y1="12" y2="12"/></g>`,
		"fallback": "nodo:fahrenheit",
	});
}

export default Component;
