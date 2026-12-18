import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zp_0elb5l.css';
import '../../css/l/lfwzg8bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zp_0elb5l"/><path class="lfwzg8bra"/></g>`,
		"fallback": "nodo:countdown",
	});
}

export default Component;
