import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rnzrzykyj.css';
import '../../css/u/u6nas5dnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rnzrzykyj"/><path class="u6nas5dnu"/></g>`,
		"fallback": "nodo:lungs",
	});
}

export default Component;
