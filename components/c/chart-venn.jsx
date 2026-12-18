import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sl6ergl1b.css';
import '../../css/h/hs3yljbrb.css';
import '../../css/q/qy4_2lb3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="sl6ergl1b"/><circle class="hs3yljbrb"/><circle class="qy4_2lb3o"/></g>`,
		"fallback": "nodo:chart-venn",
	});
}

export default Component;
