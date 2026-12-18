import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2lhx6m6g.css';
import '../../css/a/af63asbxl.css';
import '../../css/x/xm_d3cbmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y2lhx6m6g"/><line x1="5.5" x2="7.5" y1="7.5" y2="3"/><line x1="9" x2="11" y1="7.5" y2="3"/><path class="af63asbxl"/><path class="xm_d3cbmm"/></g>`,
		"fallback": "nodo:detour",
	});
}

export default Component;
