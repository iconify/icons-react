import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/f/fy9zgx_1d.css';
import '../../css/l/lebh28dsq.css';
import '../../css/f/f1gyj31uu.css';
import '../../css/j/j745dbb_f.css';
import '../../css/o/oc-x-zfzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="fy9zgx_1d"/><path class="lebh28dsq"/><circle class="f1gyj31uu"/><circle class="j745dbb_f"/><circle class="oc-x-zfzg"/></g>`,
		"fallback": "nodo:circuit-board",
	});
}

export default Component;
