import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t9e2o-13h.css';
import '../../css/s/scv5j_8-s.css';
import '../../css/y/yj51-56oi.css';
import '../../css/m/mbfabfbjg.css';
import '../../css/s/s3rprlbqj.css';
import '../../css/s/s0u05xeuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t9e2o-13h"/><path class="scv5j_8-s"/><line x1="10" x2="10" y1="13" y2="19"/><path class="yj51-56oi"/><circle class="mbfabfbjg"/><circle class="s3rprlbqj"/><path class="s0u05xeuh"/></g>`,
		"fallback": "nodo:ventilator",
	});
}

export default Component;
