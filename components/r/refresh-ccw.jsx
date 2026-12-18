import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjwkatbnt.css';
import '../../css/k/kmhyeqb-w.css';
import '../../css/k/k14n1mg7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fjwkatbnt"/><path class="kmhyeqb-w"/><path class="k14n1mg7n"/></g>`,
		"fallback": "nodo:refresh-ccw",
	});
}

export default Component;
