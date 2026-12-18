import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/t/ta39h8tvh.css';
import '../../css/l/ltdle-vuv.css';
import '../../css/q/qle0_7k_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kydrvza-i"/><circle class="ta39h8tvh"/><path class="ltdle-vuv"/><line x1="13.25" x2="13.25" y1="7.75" y2="11.25"/><path class="qle0_7k_j"/></g>`,
		"fallback": "nodo:id-card-check",
	});
}

export default Component;
