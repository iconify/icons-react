import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj_sli3za.css';
import '../../css/y/yu9il7bdq.css';
import '../../css/t/ter4dor6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dj_sli3za"/><circle class="yu9il7bdq"/><path class="ter4dor6o"/></g>`,
		"fallback": "nodo:smart-home",
	});
}

export default Component;
