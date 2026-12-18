import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjrimdb0k.css';
import '../../css/l/lg-lj_b5k.css';
import '../../css/q/qd_j5b9yf.css';
import '../../css/z/zfih_gpxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hjrimdb0k"/><rect class="lg-lj_b5k"/><rect class="qd_j5b9yf"/><path class="zfih_gpxy"/></g>`,
		"fallback": "nodo:stack-trace",
	});
}

export default Component;
