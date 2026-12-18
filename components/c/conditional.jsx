import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hybxk7b_o.css';
import '../../css/t/t4gx4xmxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hybxk7b_o"/><path class="t4gx4xmxy"/></g>`,
		"fallback": "nodo:conditional",
	});
}

export default Component;
