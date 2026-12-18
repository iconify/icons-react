import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3nebubye.css';
import '../../css/z/zj4c2q6zt.css';
import '../../css/m/mrzisbi4n.css';
import '../../css/x/xrd65c3-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="d3nebubye"/><rect class="zj4c2q6zt"/><rect class="mrzisbi4n"/><path class="xrd65c3-y"/></g>`,
		"fallback": "nodo:layout-dashboard-star",
	});
}

export default Component;
