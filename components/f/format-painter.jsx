import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwuxjkbqe.css';
import '../../css/n/nhuwnqb4c.css';
import '../../css/q/qxdcwkboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dwuxjkbqe"/><path class="nhuwnqb4c"/><rect class="qxdcwkboq"/></g>`,
		"fallback": "nodo:format-painter",
	});
}

export default Component;
