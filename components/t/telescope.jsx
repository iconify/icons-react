import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hquge8bfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hquge8bfa"/><line x1="13.35" x2="7.5" y1="10.81" y2="20.75"/><line x1="13.35" x2="16.5" y1="10.81" y2="20.75"/><line x1="13.35" x2="13.35" y1="10.81" y2="20.75"/></g>`,
		"fallback": "nodo:telescope",
	});
}

export default Component;
