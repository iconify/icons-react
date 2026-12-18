import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eq__j1bsp.css';
import '../../css/n/n27xjc13d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eq__j1bsp"/><path class="n27xjc13d"/></g>`,
		"fallback": "nodo:hair",
	});
}

export default Component;
