import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_fuehauk.css';
import '../../css/q/qt42rt_vt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q_fuehauk"/><path class="qt42rt_vt"/></g>`,
		"fallback": "nodo:precipitation",
	});
}

export default Component;
