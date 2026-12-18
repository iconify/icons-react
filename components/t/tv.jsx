import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pigkl8b5a.css';
import '../../css/c/c0ytbrbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pigkl8b5a"/><path class="c0ytbrbtr"/></g>`,
		"fallback": "nodo:tv",
	});
}

export default Component;
