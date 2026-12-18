import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8eb51brs.css';
import '../../css/f/fw4rzhbyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r8eb51brs"/><path class="fw4rzhbyj"/></g>`,
		"fallback": "nodo:blanket",
	});
}

export default Component;
