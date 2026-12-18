import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/v1w2x1bdg.css';
import '../../css/e/erpd2gbcd.css';
import '../../css/q/qb0oihwfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="v1w2x1bdg"/><circle class="erpd2gbcd"/><path class="qb0oihwfu"/></g>`,
		"fallback": "nodo:upside-down",
	});
}

export default Component;
