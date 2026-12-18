import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkn42nsot.css';
import '../../css/t/t4dawfiuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jkn42nsot"/><path class="t4dawfiuw"/></g>`,
		"fallback": "nodo:3d-scanner",
	});
}

export default Component;
