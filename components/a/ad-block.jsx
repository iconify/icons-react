import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aovzhq1id.css';
import '../../css/t/t_deyxbev.css';
import '../../css/t/tpfga3b8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aovzhq1id"/><path class="t_deyxbev"/><line x1="6.6" x2="9.9" y1="13.25" y2="13.25"/><path class="tpfga3b8k"/></g>`,
		"fallback": "nodo:ad-block",
	});
}

export default Component;
