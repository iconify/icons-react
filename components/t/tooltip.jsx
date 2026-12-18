import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f31qg_brj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f31qg_brj"/><line x1="7" x2="17" y1="10.5" y2="10.5"/></g>`,
		"fallback": "nodo:tooltip",
	});
}

export default Component;
