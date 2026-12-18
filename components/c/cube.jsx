import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hdyk4ns_s.css';
import '../../css/v/v_d71zczl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hdyk4ns_s"/><path class="v_d71zczl"/></g>`,
		"fallback": "nodo:cube",
	});
}

export default Component;
