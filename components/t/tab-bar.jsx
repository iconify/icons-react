import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/q/qg12wcchd.css';
import '../../css/s/se-281b6h.css';
import '../../css/q/q2ir_rqmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="13" y2="13"/><circle class="qg12wcchd"/><circle class="se-281b6h"/><circle class="q2ir_rqmr"/></g>`,
		"fallback": "nodo:tab-bar",
	});
}

export default Component;
