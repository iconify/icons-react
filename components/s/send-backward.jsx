import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k60z_0wjf.css';
import '../../css/w/wzq_mkanc.css';
import '../../css/r/rw3zjubru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k60z_0wjf"/><rect class="wzq_mkanc"/><line x1="9" x2="9" y1="6" y2="12"/><path class="rw3zjubru"/></g>`,
		"fallback": "nodo:send-backward",
	});
}

export default Component;
