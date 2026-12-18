import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/orc1t_aeo.css';
import '../../css/l/l6nznobhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="orc1t_aeo"/><line x1="8.5" x2="8.5" y1="5" y2="19"/><path class="l6nznobhp"/><line x1="12.5" x2="17.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:text-input",
	});
}

export default Component;
