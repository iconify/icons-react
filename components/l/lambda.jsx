import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mm2a4rbhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mm2a4rbhf"/><line x1="12.81" x2="6.25" y1="11.25" y2="20.25"/></g>`,
		"fallback": "nodo:lambda",
	});
}

export default Component;
