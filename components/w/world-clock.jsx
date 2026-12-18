import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kh6vhqwtp.css';
import '../../css/e/ee6_qlchy.css';
import '../../css/j/jrylrymav.css';
import '../../css/t/t7ell2bge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kh6vhqwtp"/><path class="ee6_qlchy"/><circle class="jrylrymav"/><path class="t7ell2bge"/><line x1="10.75" x2="21.25" y1="16" y2="16"/></g>`,
		"fallback": "nodo:world-clock",
	});
}

export default Component;
