import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ce0e_ibdf.css';
import '../../css/i/ikirqmbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ce0e_ibdf"/><circle class="ikirqmbyo"/><line x1="9" x2="14" y1="12" y2="10"/><line x1="6.75" x2="16" y1="16.75" y2="14.25"/></g>`,
		"fallback": "nodo:party-hat",
	});
}

export default Component;
