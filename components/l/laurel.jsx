import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbql7ab7x.css';
import '../../css/g/giufdvbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tbql7ab7x"/><path class="giufdvbtp"/></g>`,
		"fallback": "nodo:laurel",
	});
}

export default Component;
