import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d-2cwwhcx.css';
import '../../css/w/w7_vazn9d.css';
import '../../css/j/jf_jxl9ge.css';
import '../../css/z/zs2gk_6va.css';
import '../../css/q/qe86790ub.css';
import '../../css/q/qj6t36bdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d-2cwwhcx"/><path class="w7_vazn9d"/><path class="d-2cwwhcx"/><path class="jf_jxl9ge"/><path class="zs2gk_6va"/><path class="qe86790ub"/><path class="qj6t36bdj"/></g>`,
		"fallback": "kineticons:bot-duotone",
	});
}

export default Component;
