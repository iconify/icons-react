import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3ynah8gn.css';
import '../../css/i/iba93lfjy.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/t/tydanbcem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d3ynah8gn"/><path class="iba93lfjy"/><circle class="dmzu3ubtm"/><path class="tydanbcem"/></g>`,
		"fallback": "nodo:file-json",
	});
}

export default Component;
