import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml0u4gb2q.css';
import '../../css/m/mv8hm1bsq.css';
import '../../css/o/ojt_tlbyh.css';
import '../../css/k/kolcptjxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ml0u4gb2q"/><path class="mv8hm1bsq"/><circle class="ojt_tlbyh"/><circle class="kolcptjxe"/></g>`,
		"fallback": "nodo:boombox",
	});
}

export default Component;
