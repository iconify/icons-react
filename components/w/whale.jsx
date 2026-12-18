import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypozkobqo.css';
import '../../css/h/hq2x_gzjj.css';
import '../../css/o/on-pqp_of.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ypozkobqo"/><circle class="hq2x_gzjj"/><path class="on-pqp_of"/></g>`,
		"fallback": "nodo:whale",
	});
}

export default Component;
