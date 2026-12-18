import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z3g_lhb8d.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/o/oeweysjkd.css';
import '../../css/x/x96j3_jly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z3g_lhb8d"/><rect class="acgd7tj4s"/><path class="oeweysjkd"/><rect class="x96j3_jly"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:headset-off",
	});
}

export default Component;
