import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tz1fc0b3h.css';
import '../../css/n/n-g5w935x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tz1fc0b3h"/><circle class="n-g5w935x"/></g>`,
		"fallback": "nodo:chick",
	});
}

export default Component;
