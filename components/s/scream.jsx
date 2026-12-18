import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fzt2p_b0p.css';
import '../../css/e/eq_kp733z.css';
import '../../css/f/f0ukyib2r.css';
import '../../css/s/s0sbcq8sb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fzt2p_b0p"/><circle class="eq_kp733z"/><circle class="f0ukyib2r"/><path class="s0sbcq8sb"/></g>`,
		"fallback": "nodo:scream",
	});
}

export default Component;
