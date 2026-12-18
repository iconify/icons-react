import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4_qklztr.css';
import '../../css/o/oux0mtw9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="g4_qklztr"/><circle class="oux0mtw9o"/></g>`,
		"fallback": "nodo:venn-diagram",
	});
}

export default Component;
